// Test file for the analyze-nutrition API route
// This file can be used to test the API endpoint manually

const testData = {
    text: "chicken breast, brown rice, broccoli, olive oil",
    userData: {
        height: 175,
        weight: 70,
        bmi: 22.9,
        age: 30,
        activityLevel: "moderate",
        healthGoals: "weight maintenance"
    }
};

// Test the API endpoint
async function testAPI() {
    try {
        const response = await fetch("/api/analyze-nutrition", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(testData),
        });

        if (response.ok) {
            const result = await response.json();
            console.log("API Response:", result);
        } else {
            console.error("API Error:", response.status, response.statusText);
        }
    } catch (error) {
        console.error("Test failed:", error);
    }
}

// Uncomment to run test
// testAPI();
