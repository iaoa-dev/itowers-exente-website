# iaoa-pdf-sign

Source for `finance/vendor/iaoa-pdf-sign.js`, the in-browser PDF signing bundle used by the IAOA Invoice Generator. See `finance/SIGNING.md` for how signing works and how to set up the certificate.

```sh
npm install
npm run build   # writes ../../finance/vendor/iaoa-pdf-sign.js
```

It exposes `window.IAOASign` with:

- `inspectP12(p12Bytes, password)` reads the certificate details and throws on a wrong password.
- `createSelfSignedP12({ commonName, organization, email, password, years })` returns a new RSA-2048 `.p12` as bytes.
- `signElementToPdf(element, p12Bytes, password, opts)` renders an A4 element to a PDF, stamps it and signs it. It returns `{ bytes, sha256, signer, signingTime }`.
- `elementToPdf(element, opts)` renders the same A4 page without signing it and returns the PDF bytes.

Bundled libraries: pdf-lib (MIT), node-forge (BSD-3-Clause / GPL-2.0), @signpdf/* (MIT), html2canvas (MIT), buffer (MIT). Their license notices are kept at the end of the bundle.
