import { NextApiRequest, NextApiResponse } from 'next';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    try {
        const response = await openai.chat.completions.create({
            model: "gpt-4o",
            messages: [
                {
                    role: "system",
                    content:
                        "You are a helpful nutrition coach. First, describe what food items are shown in the image. Then, analyze their healthiness by highlighting unhealthy ingredients (like added sugars, trans fats, high sodium, artificial sweeteners) and suggest healthier swaps. Respond in plain, friendly language.",
                },
                {
                    role: "user",
                    content: [
                        { type: "text", text: "What's in this image and how healthy is it?" },
                        {
                            type: "image_url",
                            image_url: {
                                url: "https://hizoopy.com/wp-content/uploads/2024/12/Diwali-compressed.jpg",
                            },
                        },
                    ],
                },
            ],
        });

        const result = response.choices[0]?.message?.content;
        if (!result) {
            return res.status(400).json({ error: "No response from OpenAI" });
        }

        res.status(200).json({ text: result });
    } catch (error: any) {
        console.error("OpenAI error:", error);
        res.status(500).json({ error: error.message });
    }
}
