# NutriLens - AI Health Coach for Nutrition Analysis

A Next.js application that uses AI to analyze food photos and provide personalized nutrition insights.

## Features

- **AI-Powered Nutrition Analysis**: Uses OpenAI GPT-3.5-turbo for comprehensive food analysis
- **Personalized Recommendations**: Tailored advice based on user profile (BMI, age, activity level, health goals)
- **OCR Integration**: Extracts text from food images using Tesseract.js
- **Progress Tracking**: Monitor your nutrition journey over time
- **Modern UI**: Beautiful, responsive interface built with Tailwind CSS

## Recent Updates

### OpenAI Integration with API Routes (Latest)

- Replaced mock AI analysis with real OpenAI GPT-3.5-turbo integration
- **Secure Implementation**: OpenAI API calls now use server-side API routes instead of client-side
- Enhanced analysis includes:
  - Verdict: healthy/unhealthy/moderate
  - Confidence level: high/medium/low
  - Personalized recommendations
  - Nutritional insights
  - Calorie estimates
  - Macro breakdown
  - Health score (1-10 rating)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
# OpenAI API Key (Required for AI nutrition analysis) - Server-side only
OPENAI_API_KEY=your_openai_api_key_here
```

**Important**: You need to get an OpenAI API key from [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. **User Personalization**: Users set up their health profile (height, weight, age, activity level, goals)
2. **Photo Upload**: Users upload photos of their meals
3. **OCR Processing**: Tesseract.js extracts text from the images
4. **AI Analysis**: Client sends request to `/api/analyze-nutrition` API route, which securely calls OpenAI
5. **Results Display**: Comprehensive analysis results with recommendations
6. **Progress Tracking**: Users can track their nutrition journey over time

## Technical Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenAI GPT-3.5-turbo (via secure API routes)
- **OCR**: Tesseract.js
- **State Management**: React Context API
- **Storage**: Local Storage for user data and analysis history
- **API**: Next.js API routes for secure server-side operations

## API Integration

The app now uses a secure API route (`/api/analyze-nutrition`) that:

- Keeps your OpenAI API key secure on the server
- Handles all OpenAI API calls server-side
- Provides comprehensive nutrition analysis including:
  - Personalized nutrition assessments based on user profiles
  - Detailed recommendations considering health goals
  - Nutritional insights and calorie estimates
  - Macro breakdown analysis
  - Health scoring system

## Security Features

✅ **Secure API Key Management**: OpenAI API key is stored server-side only
✅ **API Route Protection**: All AI analysis goes through secure server endpoints
✅ **Input Validation**: Server-side validation of all requests
✅ **Error Handling**: Graceful fallbacks if API calls fail
✅ **Production Ready**: No client-side API key exposure

## API Endpoints

### POST `/api/analyze-nutrition`

Analyzes food ingredients using OpenAI and returns nutrition insights.

**Request Body:**

```json
{
  "text": "food ingredients text",
  "userData": {
    "height": 175,
    "weight": 70,
    "bmi": 22.9,
    "age": 30,
    "activityLevel": "moderate",
    "healthGoals": "weight maintenance"
  }
}
```

**Response:**

```json
{
  "verdict": "healthy",
  "confidence": "high",
  "recommendation": "Personalized nutrition advice...",
  "nutritionalInsights": "Nutritional benefits...",
  "calorieEstimate": "300-400 calories",
  "macroBreakdown": "Protein: 25g, Carbs: 45g, Fat: 12g",
  "healthScore": 8
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
