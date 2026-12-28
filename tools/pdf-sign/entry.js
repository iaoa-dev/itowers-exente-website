/*
 * IAOA in-browser PDF signing bundle.
 * Builds finance/vendor/iaoa-pdf-sign.js (see README.md in this folder).
 *
 * Everything runs in the visitor's browser: the .p12 certificate and its
 * password never leave the computer of the person issuing the invoice.
 */
import { Buffer } from "buffer";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import forge from "node-forge";
import { SignPdf } from "@signpdf/signpdf";
import { P12Signer } from "@signpdf/signer-p12";
import { pdflibAddPlaceholder } from "@signpdf/placeholder-pdf-lib";
import html2canvas from "html2canvas";

const A4 = { w: 595.28, h: 841.89 };

function toBuffer(u8) { return Buffer.from(u8.buffer ? new Uint8Array(u8.buffer, u8.byteOffset, u8.byteLength) : u8); }

/** Only WinAnsi characters can be drawn with the built-in Helvetica font. */
function latin(s) { return String(s || "").replace(/[^\x20-\x7E\xA0-\xFF]/g, "?"); }

function attr(cert, short) {
  const a = cert.subject.getField(short);
  return a ? a.value : "";
}

/** Opens a .p12 and returns the signing certificate's details. Throws on a wrong password. */
function inspectP12(p12Bytes, password) {
  const asn1 = forge.asn1.fromDer(forge.util.createBuffer(toBuffer(p12Bytes).toString("binary")));
  const p12 = forge.pkcs12.pkcs12FromAsn1(asn1, false, password || "");
  const keyBags = p12.getBags({ bagType: forge.pki.oids.pkcs8ShroudedKeyBag })[forge.pki.oids.pkcs8ShroudedKeyBag] || [];
  const certBags = p12.getBags({ bagType: forge.pki.oids.certBag })[forge.pki.oids.certBag] || [];
  if (!keyBags.length) throw new Error("No private key found in this certificate file.");
  const key = keyBags[0].key;
  if (!key || !key.n) throw new Error("Only RSA certificates are supported.");
  const bag = certBags.find(b => b.cert && b.cert.publicKey.n && b.cert.publicKey.n.compareTo(key.n) === 0);
  if (!bag) throw new Error("No certificate in this file matches its private key.");
  const c = bag.cert;
  const now = new Date();
  return {
    commonName: attr(c, "CN"),
    organization: attr(c, "O"),
    role: attr(c, "OU"),
    email: attr(c, "E") || "",
    issuer: (c.issuer.getField("CN") || {}).value || "",
    selfSigned: c.isIssuer(c),
    validFrom: c.validity.notBefore,
    validTo: c.validity.notAfter,
    expired: now > c.validity.notAfter || now < c.validity.notBefore,
    certPem: forge.pki.certificateToPem(c),
    fingerprint: forge.md.sha256.create().update(forge.asn1.toDer(forge.pki.certificateToAsn1(c)).getBytes()).digest().toHex().toUpperCase().match(/.{2}/g).join(":"),
  };
}

/** Makes a new self-signed RSA-2048 signing certificate and returns it as .p12 bytes. */
async function createSelfSignedP12({ commonName, organization, role, email, password, years = 5 }) {
  const keys = await new Promise((res, rej) =>
    forge.pki.rsa.generateKeyPair({ bits: 2048, workers: -1 }, (e, k) => (e ? rej(e) : res(k))));
  const cert = forge.pki.createCertificate();
  cert.publicKey = keys.publicKey;
  cert.serialNumber = "01" + forge.util.bytesToHex(forge.random.getBytesSync(15));
  cert.validity.notBefore = new Date(Date.now() - 60 * 1000);
  cert.validity.notAfter = new Date(cert.validity.notBefore);
  cert.validity.notAfter.setFullYear(cert.validity.notAfter.getFullYear() + years);
  const subject = [
    { shortName: "CN", value: commonName },
    { shortName: "O", value: organization || commonName },
    ...(role ? [{ shortName: "OU", value: role }] : []),
    { shortName: "C", value: "IN" },
  ];
  if (email) subject.push({ name: "emailAddress", value: email });
  cert.setSubject(subject);
  cert.setIssuer(subject);
  cert.setExtensions([
    { name: "basicConstraints", cA: false },
    { name: "keyUsage", digitalSignature: true, nonRepudiation: true },
    { name: "extKeyUsage", emailProtection: true },
    { name: "subjectKeyIdentifier" },
  ]);
  cert.sign(keys.privateKey, forge.md.sha256.create());
  const p12Asn1 = forge.pkcs12.toPkcs12Asn1(keys.privateKey, [cert], password, {
    algorithm: "aes256", friendlyName: commonName,
  });
  return new Uint8Array(Buffer.from(forge.asn1.toDer(p12Asn1).getBytes(), "binary"));
}

/** Renders a DOM element (the A4 invoice preview) as the only page of a new A4 PDF. */
async function renderToPdf(el, opts, author) {
  const canvas = await html2canvas(el, {
    scale: opts.scale || 3, backgroundColor: "#ffffff", useCORS: true, logging: false,
    onclone: opts.onclone,
  });
  const jpg = await new Promise(r => canvas.toBlob(b => b.arrayBuffer().then(r), "image/jpeg", 0.92));

  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(latin(opts.title || "Invoice"));
  pdfDoc.setAuthor(latin(author || ""));
  pdfDoc.setSubject(latin(opts.subject || ""));
  pdfDoc.setCreator("IAOA Invoice Generator");
  pdfDoc.setProducer("IAOA Invoice Generator (pdf-lib, @signpdf)");
  const page = pdfDoc.addPage([A4.w, A4.h]);
  const img = await pdfDoc.embedJpg(jpg);
  page.drawImage(img, { x: 0, y: 0, width: A4.w, height: A4.h });
  return { pdfDoc, page };
}

/** Same page as signElementToPdf, without a signature. Returns the PDF bytes. */
async function elementToPdf(el, opts = {}) {
  const { pdfDoc } = await renderToPdf(el, opts, opts.author);
  return pdfDoc.save();
}

/**
 * Renders a DOM element (the A4 invoice preview) into a one-page A4 PDF,
 * draws a visible signature stamp, and signs it with the .p12.
 *
 * opts.stampRect: {x,y,w,h} as fractions (0..1) of the element, top-left origin.
 * opts.onclone: passed to html2canvas, to adjust the cloned element before capture.
 */
async function signElementToPdf(el, p12Bytes, password, opts = {}) {
  const info = inspectP12(p12Bytes, password); // fails fast on a wrong password
  if (info.expired) throw new Error("The signing certificate has expired (valid until " + info.validTo.toDateString() + ").");

  const { pdfDoc, page } = await renderToPdf(el, opts, info.organization || info.commonName);

  const signingTime = new Date();
  let widgetRect = [0, 0, 0, 0];
  if (opts.stampRect) {
    const r = opts.stampRect;
    const x = r.x * A4.w, w = r.w * A4.w, h = r.h * A4.h;
    const y = A4.h - (r.y * A4.h) - h;
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    page.drawRectangle({ x, y, width: w, height: h, color: rgb(0.94, 0.99, 0.96), borderColor: rgb(0.04, 0.48, 0.24), borderWidth: 0.8 });
    const when = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit", hour12: false,
    }).format(signingTime) + " IST";
    const lines = [
      [bold, "Digitally signed by " + (info.commonName || info.organization)],
      [font, [info.role, info.organization && info.organization !== info.commonName ? "for " + info.organization : ""].filter(Boolean).join(", ")],
      [font, "Date: " + when],
      [font, opts.stampNote || ""],
    ].filter(l => l[1]);
    let size = 7;
    const widest = () => Math.max(...lines.map(([f, t]) => f.widthOfTextAtSize(latin(t), size)));
    while (size > 5 && widest() > w - 8) size -= 0.25;
    const lh = size * 1.25, total = lh * lines.length;
    let ty = y + h / 2 + total / 2 - size;
    for (const [f, t] of lines) {
      const s = latin(t), tw = f.widthOfTextAtSize(s, size);
      page.drawText(s, { x: x + (w - tw) / 2, y: ty, size, font: f, color: rgb(0.02, 0.3, 0.15) });
      ty -= lh;
    }
    widgetRect = [x, y, x + w, y + h];
  }

  pdflibAddPlaceholder({
    pdfDoc, pdfPage: page,
    reason: latin(opts.reason || "Issuer of this document"),
    contactInfo: latin(info.email || opts.contactInfo || ""),
    name: latin(info.commonName),
    location: latin(opts.location || "India"),
    signingTime,
    signatureLength: 16384,
    widgetRect,
    appName: "IAOA Invoice Generator",
  });
  const unsigned = await pdfDoc.save({ useObjectStreams: false });
  const signer = new P12Signer(toBuffer(p12Bytes), { passphrase: password || "" });
  const signed = await new SignPdf().sign(toBuffer(unsigned), signer, signingTime);
  const bytes = new Uint8Array(signed);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const sha256 = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
  return { bytes, sha256, signer: info, signingTime };
}

window.IAOASign = { inspectP12, createSelfSignedP12, signElementToPdf, elementToPdf, version: "2" };
