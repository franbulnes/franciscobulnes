# Rebuild the English Aurora demo

The attached source patch is based on Aurora commit 98fd7a9 (franbulnes/Aurora). Do not apply it to the Spanish deployment or challenge submission; apply it to a fresh, separate checkout.

    git apply /path/to/aurora-en-source.patch
    npm ci
    npm run build

Copy the generated `entregables/Aurora.html` to the portfolio's `public/aurora/en/index.html`. The date can be toggled in the Profile and options menu, so no separate HTML is needed. Place the existing `eng.traineddata.gz` and `tessdata-LICENSE.txt` alongside that English index, and retain the portfolio's PDF.js and Tesseract runtime under `public/aurora/reader/`. The English model is from [Tesseract tessdata_fast](https://github.com/tesseract-ocr/tessdata_fast/blob/main/eng.traineddata), under Apache-2.0. The TXT and manually added sample document flows work without OCR; image OCR and PDF extraction depend on the deployed sibling assets. Document processing and storage are local. No documents are transmitted to a server.
