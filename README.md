# NutriLens - AI Health Coach for Nutrition Analysis

A Next.js application that uses AI to analyze food photos and provide personalized nutrition insights.

## Features

- **AI-Powered Nutrition Analysis**: Uses OpenAI GPT-3.5-turbo for comprehensive food analysis
- **Dual Analysis Modes**:
  - Text-based analysis for ingredient lists
  - Image-based analysis using OpenAI Vision for instant meal photos
- **Personalized Recommendations**: Tailored advice based on user profile (BMI, age, activity level, health goals)
- **OCR Integration**: Extracts text from food images using Tesseract.js
- **Progress Tracking**: Monitor your nutrition journey over time
- **Modern UI**: Beautiful, responsive interface built with Tailwind CSS

## Recent Updates

### OpenAI Integration with API Routes (Latest)

- Replaced mock AI analysis with real OpenAI GPT-3.5-turbo integration
- **Secure Implementation**: OpenAI API calls now use server-side API routes instead of client-side
- **Dual Analysis Modes**:
  - **Text Analysis**: Upload ingredient lists for detailed nutrition insights
  - **Image Analysis**: Take photos of meals for instant AI-powered ingredient identification and analysis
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
2. **Choose Analysis Mode**:
   - **Text Analysis**: Upload ingredient lists or use OCR to extract text from images
   - **Image Analysis**: Take a photo of your meal for instant AI analysis
3. **AI Processing**:
   - Text mode: Client sends text to `/api/analyze-nutrition` API route
   - Image mode: Client sends image to `/api/analyze-image` API route using OpenAI Vision
4. **Results Display**: Comprehensive analysis results with recommendations
5. **Progress Tracking**: Users can track their nutrition journey over time

## Technical Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenAI GPT-3.5-turbo (text) + GPT-4 Vision (images) via secure API routes
- **OCR**: Tesseract.js (for text extraction from images)
- **State Management**: React Context API
- **Storage**: Local Storage for user data and analysis history
- **API**: Next.js API routes for secure server-side operations

## API Integration

The app now uses two secure API routes:

### 1. `/api/analyze-nutrition` (Text Analysis)

- Analyzes ingredient text using OpenAI GPT-3.5-turbo
- Keeps your OpenAI API key secure on the server
- Provides comprehensive nutrition analysis

### 2. `/api/analyze-image` (Image Analysis)

- Analyzes food images using OpenAI GPT-4 Vision
- Identifies ingredients directly from photos
- Provides instant nutrition insights without manual text input

Both endpoints:

- Keep your OpenAI API key secure server-side
- Handle all OpenAI API calls server-side
- Provide comprehensive nutrition analysis including:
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
✅ **Image Processing**: Secure image handling with base64 encoding

## API Endpoints

### POST `/api/analyze-nutrition`

Analyzes food ingredients text using OpenAI and returns nutrition insights.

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

### POST `/api/analyze-image`

Analyzes food images using OpenAI Vision and returns nutrition insights.

**Request Body:**

```json
{
  "image": "base64_encoded_image_string",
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

**Response (both endpoints):**

```json
{
  "verdict": "healthy",
  "confidence": "high",
  "recommendation": "Personalized nutrition advice...",
  "ingredients": "Identified food items...",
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
