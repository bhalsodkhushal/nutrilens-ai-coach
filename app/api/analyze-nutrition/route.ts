import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
    try {
        const { text, userData } = await request.json();

        if (!text || !userData) {
            return NextResponse.json(
                { error: "Missing required fields: text and userData" },
                { status: 400 }
            );
        }

        const prompt = `Analyze the following food ingredients and provide a comprehensive nutrition assessment. 

User Profile:
- Height: ${userData.height}cm
- Weight: ${userData.weight}kg
- BMI: ${userData.bmi}
- Age: ${userData.age}
- Activity Level: ${userData.activityLevel}
- Health Goals: ${userData.healthGoals}

Food Ingredients:
${text}

Please provide a detailed analysis in the following JSON format:
{
  "verdict": "healthy" | "unhealthy" | "moderate",
  "confidence": "high" | "medium" | "low",
  "recommendation": "detailed recommendation based on user profile and ingredients",
  "nutritionalInsights": "specific nutritional benefits or concerns",
  "calorieEstimate": "estimated calorie range",
  "macroBreakdown": "protein, carbs, fat breakdown if identifiable",
  "healthScore": "1-10 rating based on nutritional value"
}

Focus on providing personalized advice based on the user's health profile and goals.`;

        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo",
            messages: [
                {
                    role: "system",
                    content:
                        "You are a professional nutritionist and health coach. Provide accurate, helpful, and personalized nutrition advice based on the user's profile and food ingredients. Always respond with valid JSON format.",
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: 500,
        });

        const responseText = completion.choices[0]?.message?.content;
        if (!responseText) {
            throw new Error("No response from OpenAI");
        }

        // Parse the JSON response
        const analysis = JSON.parse(responseText);

        // Ensure the response has the expected format
        const result = {
            verdict: analysis.verdict || "moderate",
            confidence: analysis.confidence || "medium",
            recommendation:
                analysis.recommendation ||
                "Unable to provide specific recommendation at this time.",
            nutritionalInsights: analysis.nutritionalInsights || "",
            calorieEstimate: analysis.calorieEstimate || "",
            macroBreakdown: analysis.macroBreakdown || "",
            healthScore: analysis.healthScore || 5,
        };

        return NextResponse.json(result);
    } catch (error) {
        console.error("OpenAI API error:", error);

        // Return fallback response if OpenAI fails
        return NextResponse.json(
            {
                verdict: "moderate",
                confidence: "low",
                recommendation:
                    "Unable to complete AI analysis. Please try again or consult with a nutritionist.",
                nutritionalInsights: "",
                calorieEstimate: "",
                macroBreakdown: "",
                healthScore: 5,
            },
            { status: 500 }
        );
    }
}
