import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
    try {
        console.log("Image analysis API called");

        const { image, userData } = await request.json();
        console.log("Received request with:", {
            imageLength: image?.length || 0,
            userDataKeys: userData ? Object.keys(userData) : [],
        });

        // Validate inputs
        if (!image || !userData) {
            return NextResponse.json(
                { error: "Missing required fields: image and userData" },
                { status: 400 }
            );
        }
        if (typeof image !== "string" || image.length === 0) {
            return NextResponse.json(
                { error: "Invalid image data" },
                { status: 400 }
            );
        }
        if (!process.env.OPENAI_API_KEY) {
            throw new Error("OpenAI API key is not configured");
        }

        const prompt = `Analyze this food image and provide a comprehensive nutrition assessment. 

User Profile:
- Height: ${userData.height}cm
- Weight: ${userData.weight}kg
- BMI: ${userData.bmi}
- Goal: ${userData.goal}
- Unit System: ${userData.unitSystem}

Please identify the food items in the image and provide a detailed analysis in the following JSON format:
{
  "verdict": "healthy" | "unhealthy" | "moderate",
  "confidence": "high" | "medium" | "low",
  "recommendation": "detailed recommendation based on user profile and identified foods",
  "ingredients": "list of identified food items and ingredients",
  "nutritionalInsights": "specific nutritional benefits or concerns",
  "calorieEstimate": "estimated calorie range",
  "macroBreakdown": "protein, carbs, fat breakdown if identifiable",
  "healthScore": "1-10 rating based on nutritional value"
}

Focus on providing personalized advice based on the user's health profile and goals. Be specific about what foods you can identify in the image.`;

        // Ensure image is prefixed correctly (JPEG is safest default)
        const base64Image = `data:image/jpeg;base64,${image}`;

        console.log("Starting OpenAI Vision API call...");
        let completion;
        try {
            completion = await openai.chat.completions.create({
                model: "gpt-4o", // Updated model
                messages: [
                    {
                        role: "system",
                        content:
                            "You are a professional nutritionist and health coach. Analyze food images and always respond with valid JSON only.",
                    },
                    {
                        role: "user",
                        content: [
                            { type: "text", text: prompt },
                            {
                                type: "image_url",
                                image_url: { url: base64Image },
                            },
                        ],
                    },
                ],
                max_tokens: 1000,
            });
        } catch (apiError) {
            console.error("OpenAI Vision API request failed:", apiError);
            throw apiError;
        }

        const responseText = completion.choices[0]?.message?.content || "";
        console.log("OpenAI raw response:", responseText);

        // Safely extract JSON from AI response
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error("No valid JSON found in AI response");
        }

        let analysis;
        try {
            analysis = JSON.parse(jsonMatch[0]);
        } catch (parseError) {
            console.error("JSON parsing failed:", parseError);
            throw new Error("Failed to parse AI response as JSON");
        }

        // Ensure default values for missing fields
        const result = {
            verdict: analysis.verdict || "moderate",
            confidence: analysis.confidence || "medium",
            recommendation:
                analysis.recommendation ||
                "Unable to provide specific recommendation at this time.",
            ingredients:
                analysis.ingredients || "Unable to identify specific ingredients",
            nutritionalInsights: analysis.nutritionalInsights || "",
            calorieEstimate: analysis.calorieEstimate || "",
            macroBreakdown: analysis.macroBreakdown || "",
            healthScore: analysis.healthScore || 5,
        };

        console.log("Returning result:", result);
        return NextResponse.json(result);

    } catch (error) {
        console.error("OpenAI Vision API error details:", error);
        return NextResponse.json(
            {
                verdict: "moderate",
                confidence: "low",
                recommendation:
                    "Unable to complete AI image analysis. Please try again later.",
                ingredients: "Unable to identify ingredients",
                nutritionalInsights: "",
                calorieEstimate: "",
                macroBreakdown: "",
                healthScore: 5,
            },
            { status: 500 }
        );
    }
}
