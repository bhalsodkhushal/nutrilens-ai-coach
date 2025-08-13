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
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              AI Image Text Analysis
            </h1>
            <p className="text-xl text-gray-600">
              Upload a photo of your meal ingredients for personalized health
              insights
            </p>
          </div>

          {/* User Info Card */}
          <div className="mt-8 bg-white rounded-2xl p-6 shadow-xl max-w-md mx-auto">
            <div className="flex justify-between items-center text-lg">
              <div className="text-center flex-1">
                <p className="text-gray-600 text-sm">BMI</p>
                <p className="font-bold text-blue-600 text-2xl">
                  {userData.bmi.toFixed(1)}
                </p>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="text-center flex-1">
                <p className="text-gray-600 text-sm">Goal</p>
                <p className="font-bold text-green-600 text-lg capitalize">
                  {userData.goal}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Analysis Steps */}
        <div className="space-y-8">
          {/* Step 1: Upload */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold mr-4">
                1
              </div>
              <h3 className="text-2xl font-semibold text-gray-900">
                Upload Image
              </h3>
            </div>
            <label htmlFor="file-upload" className="block w-full">
              <input
                id="file-upload"
                ref={fileInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileChange}
                className="hidden"
              />
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center cursor-pointer hover:border-blue-400 transition-all duration-300 hover:bg-blue-50">
                <svg
                  className="mx-auto h-16 w-16 text-gray-400 mb-6"
                  stroke="currentColor"
                  fill="none"
                  viewBox="0 0 48 48"
                >
                  <path
                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <p className="text-xl text-gray-600 mb-2">
                  Click to upload or take a photo
                </p>
                <p className="text-gray-500">Supports JPG, PNG, GIF</p>
              </div>
            </label>
          </div>

          {/* Step 2: Preview & OCR */}
          {preview && (
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-bold mr-4">
                  2
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">
                  Extract Text
                </h3>
              </div>
              <div className="text-center mb-6">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-64 h-64 object-cover rounded-2xl mx-auto shadow-lg"
                />
              </div>
              <button
                onClick={handleOCR}
                disabled={loading === "ocr"}
                className="w-full bg-blue-600 text-white font-semibold py-4 px-8 rounded-xl text-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                {loading === "ocr"
                  ? "Extracting text..."
                  : "Extract Text from Image"}
              </button>
            </div>
          )}

          {/* Step 3: Ingredients & Analysis */}
          {ingredients && (
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold mr-4">
                  3
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">
                  Analyze Ingredients
                </h3>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <p className="text-sm text-gray-600 mb-3 font-medium">
                  Extracted text:
                </p>
                <p className="text-gray-800 text-base leading-relaxed">
                  {ingredients}
                </p>
              </div>
              <button
                onClick={handleAnalyze}
                disabled={loading === "ai"}
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold py-4 px-8 rounded-xl text-lg hover:from-green-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              >
                {loading === "ai" ? "Analyzing..." : "Analyze Health Impact"}
              </button>
            </div>
          )}

          {/* Reset Button */}
          {preview && (
            <div className="text-center">
              <button
                onClick={resetAnalysis}
                className="text-gray-600 hover:text-gray-800 py-3 px-8 rounded-xl border-2 border-gray-300 hover:border-gray-400 transition-all duration-200 font-medium"
              >
                Start Over
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
