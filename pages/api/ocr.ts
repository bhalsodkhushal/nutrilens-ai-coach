import type { NextApiRequest, NextApiResponse } from "next";
import { createWorker } from "tesseract.js";
// @ts-expect-error not have type for this
const client = new vision.ImageAnnotatorClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const { image } = req.body;
  if (!image) return res.status(400).json({ error: "Missing image" });

  try {
    // image can be a base64 string (data URL or just base64)
    let imageBuffer = image;
    // Remove data URL prefix if present
    if (image.startsWith("data:image")) {
      imageBuffer = image.split(",")[1];
    }
    const [result] = await client.textDetection({ image: { content: imageBuffer } });
    const detections = result.textAnnotations;
    const text = detections && detections.length ? detections[0].description : "";
    res.status(200).json({ text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "OCR error" });
  }
} 