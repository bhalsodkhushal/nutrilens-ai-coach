"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserContext";
import { useAnalysis } from "@/contexts/AnalysisContext";
import { createWorker } from "tesseract.js";

export default function AnalyzePage() {
  const router = useRouter();
  const { userData } = useUser();
  const { setCurrentResult } = useAnalysis();

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [ingredients, setIngredients] = useState<string>("");
  const [loading, setLoading] = useState<"ocr" | "ai" | null>(null);
  const [step, setStep] = useState<number>(1);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check if user has completed personalization
  React.useEffect(() => {
    // Wait a bit for context to load
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (!userData || userData.height === 0 || userData.weight === 0) {
        router.push("/personalize");
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [userData, router]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setIngredients("");
    setAnalysisResult(null);
    setStep(2);
  };

  const handleOCR = async () => {
    if (!file) return;
    setLoading("ocr");

    try {
      const worker = await createWorker();
      await worker.loadLanguage("eng");
      await worker.initialize("eng");
      const {
        data: { text },
      } = await worker.recognize(file);
      await worker.terminate();

      setIngredients(text.trim());
      setStep(3);
    } catch (err) {
      alert("OCR failed – try clearer lighting or a different image.");
      console.error(err);
    } finally {
      setLoading(null);
    }
  };

  const handleAnalyze = async () => {
    if (!ingredients || !userData) return;
    setLoading("ai");

    try {
      // Mock AI analysis for now - replace with your actual API call
      const mockResult = await analyzeNutritionWithAI(ingredients, userData);
      setAnalysisResult(mockResult);
      setStep(4);

      // Save to context for results screen
      const result = {
        id: Date.now().toString(),
        timestamp: new Date(),
        imageUrl: preview,
        verdict: mockResult.verdict,
        confidence: mockResult.confidence,
        recommendation: mockResult.recommendation,
        ingredients: ingredients,
        nutritionalInsights: mockResult.nutritionalInsights,
        calorieEstimate: mockResult.calorieEstimate,
        macroBreakdown: mockResult.macroBreakdown,
        healthScore: mockResult.healthScore,
      };

      setCurrentResult(result);
      router.push("/results");
    } catch (err) {
      alert("Analysis failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(null);
    }
  };

  // OpenAI-powered nutrition analysis function using API route
  const analyzeNutritionWithAI = async (text: string, userData: any) => {
    try {
      const response = await fetch("/api/analyze-nutrition", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text,
          userData: {
            height: userData.height,
            weight: userData.weight,
            bmi: userData.bmi,
            goal: userData.goal,
            unitSystem: userData.unitSystem,
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error("API call error:", error);
      // Fallback to basic analysis if API fails
      return {
        verdict: "moderate",
        confidence: "low",
        recommendation:
          "Unable to complete AI analysis. Please try again or consult with a nutritionist.",
        nutritionalInsights: "",
        calorieEstimate: "",
        macroBreakdown: "",
        healthScore: 5,
      };
    }
  };

  const resetAnalysis = () => {
    setFile(null);
    setPreview("");
    setIngredients("");
    setAnalysisResult(null);
    setStep(1);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!userData || userData.height === 0 || userData.weight === 0) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4 py-6 sm:py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Food Analysis
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 px-4">
              Upload a photo of your meal for personalized health insights
            </p>
          </div>

          {/* User Info Card */}
          <div className="mt-6 sm:mt-8 bg-white rounded-2xl p-4 sm:p-6 shadow-xl max-w-md mx-auto">
            <div className="flex justify-between items-center text-base sm:text-lg">
              <div className="text-center flex-1">
                <p className="text-gray-600 text-xs sm:text-sm">BMI</p>
                <p className="font-bold text-blue-600 text-xl sm:text-2xl">
                  {userData.bmi.toFixed(1)}
                </p>
              </div>
              <div className="w-px h-8 sm:h-12 bg-gray-300"></div>
              <div className="text-center flex-1">
                <p className="text-gray-600 text-xs sm:text-sm">Goal</p>
                <p className="font-bold text-green-600 text-base sm:text-lg capitalize">
                  {userData.goal}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Steps */}
        <div className="space-y-6 sm:space-y-8">
          {/* Step 1: Upload */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center mb-4 sm:mb-6">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold mr-3 sm:mr-4 text-sm sm:text-base">
                1
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">
                Upload Image
              </h3>
            </div>
            <label htmlFor="file-upload" className="block w-full">
              <input
                id="file-upload"
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 sm:p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
                <div className="text-4xl sm:text-5xl mb-4">📸</div>
                <p className="text-lg sm:text-xl font-medium text-gray-700 mb-2">
                  Click to upload or drag and drop
                </p>
                <p className="text-sm sm:text-base text-gray-500">
                  PNG, JPG, WebP up to 10MB
                </p>
              </div>
            </label>
          </div>

          {/* Step 2: OCR Processing */}
          {step >= 2 && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center mb-4 sm:mb-6">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold mr-3 sm:mr-4 text-sm sm:text-base">
                  2
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">
                  Extract Text
                </h3>
              </div>
              {preview && (
                <div className="mb-4 sm:mb-6">
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-w-full h-48 sm:h-64 object-cover rounded-xl shadow-lg"
                  />
                </div>
              )}
              <button
                onClick={handleOCR}
                disabled={loading === "ocr"}
                className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading === "ocr" ? (
                  <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                    <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  "Extract Ingredients"
                )}
              </button>
            </div>
          )}

          {/* Step 3: Ingredients & Analysis */}
          {step >= 3 && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
              <div className="flex items-center mb-4 sm:mb-6">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold mr-3 sm:mr-4 text-sm sm:text-base">
                  3
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">
                  Analyze Ingredients
                </h3>
              </div>
              {ingredients && (
                <div className="mb-4 sm:mb-6">
                  <label className="block text-sm sm:text-base font-medium text-gray-700 mb-2">
                    Extracted Ingredients:
                  </label>
                  <textarea
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    className="w-full h-24 sm:h-32 p-3 sm:p-4 border border-gray-300 rounded-xl resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ingredients will appear here..."
                  />
                </div>
              )}
              <button
                onClick={handleAnalyze}
                disabled={loading === "ai" || !ingredients}
                className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading === "ai" ? (
                  <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                    <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white"></div>
                    <span>Analyzing...</span>
                  </div>
                ) : (
                  "Analyze Health Impact"
                )}
              </button>
            </div>
          )}
        </div>

        {/* Reset Button */}
        {step > 1 && (
          <div className="text-center mt-6 sm:mt-8">
            <button
              onClick={resetAnalysis}
              className="text-gray-600 hover:text-gray-800 font-medium text-base sm:text-lg underline"
            >
              Start Over
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
