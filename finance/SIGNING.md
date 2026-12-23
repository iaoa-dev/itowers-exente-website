# Digitally signed invoices

The Invoice Generator (`finance/IAOA Invoice Generator.html`) can issue invoices and credit notes as **digitally signed PDFs**. The signing happens entirely in the browser of the person issuing the invoice. The website has no server, and the certificate file and its password never leave that person's computer.

## How it works

1. The person issuing the invoice fills in the form as usual.
2. They click **🔏 Generate digitally signed PDF**.
3. The page turns the A4 preview into a PDF, adds a "Digitally signed by …" stamp in the signature box, and signs the file with the association's certificate (a PDF signature with SHA-256 and RSA, `adbe.pkcs7.detached`).
4. The signed PDF downloads, named after the invoice number (for example `IAOA-26-27-0192.pdf`), and the invoice is logged in the register with the signer, signing time and the file's SHA-256 fingerprint.

If anyone changes even one byte of the signed PDF, Adobe Reader (and every other PDF reader that checks signatures) reports the signature as broken.

Only someone who has a signer's `.p12` certificate file **and** its password can produce a signed invoice in that person's name. The passcode screen on the page is only a convenience: the certificate is what actually controls who can sign.

## One-time setup: each signer creates their own certificate

Every person who issues invoices (for example Karthik, Vasant, Satya and Nalini) gets **their own** certificate in their own name. Don't share one certificate. The name inside the certificate is what shows who signed:

- in the stamp on the invoice ("Digitally signed by Karthik Raman, Treasurer, for I Towers Exente Apartment Owners Association"),
- in Adobe Reader's signature panel,
- in the register and its CSV/Excel exports (columns *Signed By*, *Signed At*, *Certificate SHA-256* and *PDF SHA-256*).

Each person does this once, on their own computer:

1. Open the Invoice Generator and expand **🔏 Signing certificate → ➕ Create my signing certificate**.
2. Enter your full name, your role (optional, for example *Treasurer*), your email, and a strong password. The email must be one of the approved signer emails (see below), and it is written into your certificate.
3. Click **Create and download certificate**. Your browser downloads `IAOA_signing_certificate_<Your_Name>.p12`. Keep this file and its password to yourself, for example in your password manager.
4. Copy the **SHA-256** fingerprint shown under the certificate and send it to whoever maintains the website.

### Approved signer emails

Only the people listed in `ALLOWED_SIGNERS` in `finance/IAOA Invoice Generator.html` can create a certificate on the page. When someone types their email, the page fills in their name and role from this list (they can still correct them).

The website's code is public, so the list doesn't contain the email addresses themselves. It holds a fingerprint of each one (a SHA-256 hash). The page can check a typed email against the list, but nobody can read the addresses off the website:

```js
const ALLOWED_SIGNERS = [
  { emailFp:"3f6c…", name:"Full Name", role:"President" },
  // one line per office bearer
];
```

**To add someone:** open the Invoice Generator in Chrome or Edge, press **F12**, choose the **Console** tab, and run:

```js
await iaoaEmailFingerprint("their.email@gmail.com")
```

Copy the long code it prints into a new line, with their name and role. **To remove someone:** delete their line. Letter case and spaces in the email don't matter.

**Be clear about what this does.** The website has no server, so this check runs in the browser, and anyone who saves a copy of the page can edit the list or make a certificate another way (for example with OpenSSL). It stops honest mistakes, such as a non-committee member creating a certificate by accident. It does not stop someone determined. What really decides whether a signature is accepted is the fingerprint list below. Enforcing the email list for real would need a small server with Google sign-in, which we chose not to build.

### Register the signers on the page

The maintainer adds one line per person to `KNOWN_SIGNERS` in `finance/IAOA Invoice Generator.html`:

```js
const KNOWN_SIGNERS = {
  "A1:99:95:...:61:79": "Karthik Raman (Treasurer)",
  "B3:CD:B7:...:70:26": "Vasant (Secretary)",
};
```

Once the list has entries, the page shows "✔ on the association's signer list" for those certificates and warns before signing with any other one. Because the website has no server, this check can't stop a determined person. The real proof is the fingerprint: anyone can compare the certificate in a signed PDF with the list. So keep this list, or a copy of it, as the association's record of who holds which certificate.

When someone leaves the committee, remove their line. Invoices they already signed stay valid.

You can also bring a certificate made elsewhere, for example with OpenSSL:

```sh
openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 1825 \
  -subj "/CN=Karthik Raman/OU=Treasurer/O=I Towers Exente Apartment Owners Association/C=IN"
openssl pkcs12 -export -inkey key.pem -in cert.pem -out IAOA_signing_certificate_Karthik_Raman.p12
```

Only RSA keys are supported.

## Signing an invoice

1. Expand **🔏 Signing certificate**, choose the `.p12` file, and type its password.
   - Or tick **Remember my certificate on this device** once (see below), and from then on just click the button.
2. Click **🔏 Generate digitally signed PDF**.

### Remember my certificate on this device

Ticking **Remember my certificate on this device** saves your certificate in this browser, so you can sign later without choosing the file or typing the password. It is opt-in, and it applies only to that browser on that computer.

How it is stored: the `.p12` file and its password are kept in the browser's own storage (IndexedDB) for this website. The password is encrypted with a key the browser creates for this purpose and won't let any script read out. It is never stored in plain text, and nothing is uploaded.

**The trade-off, in plain words:** anyone who can use that browser on that computer, while it is unlocked and signed in as you, can sign invoices in your name without knowing the password. So:

- Only tick it on **your own** computer, in **your own** browser profile, with a screen lock on the computer.
- Never tick it on a shared or office computer.
- To stop remembering it, click **Forget certificate**. Clearing this website's data in the browser settings also removes it.
- The remembered copy belongs to the address you opened the page from. A copy remembered on the live site is separate from one remembered on a local test file.

**If a laptop is lost or stolen**, or you think someone else used your certificate:

1. Tell the other signers straight away.
2. Remove your line from `KNOWN_SIGNERS` (and your line from `ALLOWED_SIGNERS` if you're leaving office), so the page warns about your old certificate.
3. Create a new certificate on another computer and send your new fingerprint to be listed.
4. Check the register for any invoice signed with your old certificate's fingerprint after the date of the loss, and cancel any you didn't issue with a credit note.

Invoices you signed before the loss stay valid.

If the password is wrong, nothing is issued and the invoice number does not advance.

## "Validity unknown" in Adobe Reader

A self-signed certificate proves the PDF has not been changed since signing, but Adobe does not know who owns the certificate, so it shows the signature as **"validity unknown"**. To make it show as valid:

- **On your own computers:** open an invoice signed by each person in Adobe Reader, click the signature, then **Signature Properties → Show Signer's Certificate → Trust → Add to Trusted Certificates** (tick "Use this certificate as a trusted root"). Check first that the SHA-256 fingerprint matches the one shown on the Invoice Generator.
- **For customers:** share each signer's public certificate (**Download public certificate (.cer)** in the Invoice Generator) so they can trust it the same way, or publish the fingerprints on the website.
- **So that everyone sees it as valid with no setup:** buy each signer a document-signing certificate in their own name that Adobe trusts (an organization *Document Signer* certificate from a licensed Indian CA, or another AATL-listed provider), in `.p12` / `.pfx` form with an RSA key. Load it instead of the self-signed one. No code change is needed.

A Class 3 DSC on a **USB token** cannot be used by this page, because browsers cannot reach keys stored on a hardware token. To sign with a token, download the unsigned PDF and sign it in Adobe Reader with **Use a Certificate**.

## Rebuilding the signing library

The page lazily loads `finance/vendor/iaoa-pdf-sign.js`, a bundle of pdf-lib, node-forge, @signpdf and html2canvas. Its source and build script are in `tools/pdf-sign/`:

```sh
cd tools/pdf-sign
npm install
npm run build
```
