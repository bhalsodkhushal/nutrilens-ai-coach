# NutriLens MVP (Next.js)

Minimal demo app that:
1. Lets you pick or snap a photo of a nutrition label.
2. Extracts the ingredients list with on‑device OCR (Tesseract.js).
3. Sends the text to OpenAI GPT to flag unhealthy items.

## Quick start
```bash
# clone / unzip, then:
cd nutri-lens
npm install
# add your OpenAI key
echo "OPENAI_API_KEY=sk-..." > .env.local
npm run dev
```

Open http://localhost:3000  

On mobile, allow camera permissions so you can take a picture directly.

## Notes
* OpenAI call happens server‑side in `/pages/api/analyze.ts` for security.
* For production you'd probably switch OCR to Google Vision API for speed.
* Styles are plain CSS, mobile‑first, no external frameworks.
