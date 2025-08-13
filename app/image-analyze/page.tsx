"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserContext";
import { useAnalysis } from "@/contexts/AnalysisContext";

export default function ImageAnalyzePage() {
  const router = useRouter();
  const { userData } = useUser();
  const { setCurrentResult } = useAnalysis();

  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [loading, setLoading] = useState<"upload" | "ai" | null>(null);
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

    // Validate file type
    if (!selectedFile.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    // Validate file size (max 10MB)
    if (selectedFile.size > 10 * 1024 * 1024) {
      alert("Image size should be less than 10MB.");
      return;
    }

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setAnalysisResult(null);
    setStep(2);
  };

  const handleAnalyze = async () => {
    if (!file || !userData) return;
    setLoading("ai");

    try {
      console.log("Starting image analysis...");
      console.log("User data:", userData);

      // Convert image to base64 for API
      const base64Image = await convertImageToBase64(file);
      console.log("Image converted to base64, length:", base64Image.length);

      // Call the image analysis API
      const result = await analyzeImageWithAI(base64Image, userData);
      console.log("API response:", result);

      setAnalysisResult(result);
      setStep(3);

      // Save to context for results screen
      const analysisResult = {
        id: Date.now().toString(),
        timestamp: new Date(),
        imageUrl: preview,
        verdict: result.verdict,
        confidence: result.confidence,
        recommendation: result.recommendation,
        ingredients: result.ingredients || "",
        nutritionalInsights: result.nutritionalInsights,
        calorieEstimate: result.calorieEstimate,
        macroBreakdown: result.macroBreakdown,
        healthScore: result.healthScore,
      };

      setCurrentResult(analysisResult);
      router.push("/results");
    } catch (err) {
      console.error("Analysis error details:", err);
      alert("Analysis failed. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  const convertImageToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        // Remove the data:image/jpeg;base64, prefix
        const base64 = result.split(",")[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const analyzeImageWithAI = async (base64Image: string, userData: any) => {
    try {
      console.log("Making API call to /api/analyze-image");
      console.log("Request payload:", {
        imageLength: base64Image.length,
        userData: userData,
      });

      const response = await fetch("/api/analyze-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: base64Image,
          userData: {
            height: userData.height,
            weight: userData.weight,
            bmi: userData.bmi,
            goal: userData.goal,
            unitSystem: userData.unitSystem,
          },
        }),
      });

      console.log("API response status:", response.status);
      console.log("API response headers:", response.headers);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("API error response:", errorText);
        throw new Error(
          `API request failed: ${response.status} - ${errorText}`
        );
      }

      const result = await response.json();
      console.log("API success response:", result);
      return result;
    } catch (error) {
      console.error("API call error details:", error);
      throw error;
    }
  };

  const resetAnalysis = () => {
    setFile(null);
    setPreview("");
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
              AI Image Analysis
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 px-4">
              Upload a photo of your meal for instant AI-powered nutrition
              insights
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
              <div className="text-center flex-1 border-l border-r border-gray-200">
                <p className="text-gray-600 text-xs sm:text-sm">Goal</p>
                <p className="font-bold text-green-600 text-base sm:text-lg capitalize">
                  {userData.goal}
                </p>
              </div>
              <div className="text-center flex-1">
                <p className="text-gray-600 text-xs sm:text-sm">Weight</p>
                <p className="font-bold text-purple-600 text-xl sm:text-2xl">
                  {userData.weight}kg
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Step 1: Upload Image */}
        {step === 1 && (
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 text-center">
            <div className="text-5xl sm:text-6xl mb-4 sm:mb-6">📸</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Upload Your Meal Photo
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 px-4">
              Take a clear photo of your meal and our AI will analyze it
              instantly
            </p>

            <div className="space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 sm:py-6 px-8 sm:px-12 rounded-2xl text-lg sm:text-xl shadow-xl hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300"
              >
                Choose Image
              </button>
            </div>

            <div className="mt-6 sm:mt-8 text-xs sm:text-sm text-gray-500">
              <p>Supported formats: JPG, PNG, WebP</p>
            </div>
          </div>
        )}

        {/* Step 2: Image Preview & Analysis */}
        {step === 2 && (
          <div className="space-y-6 sm:space-y-8">
            {/* Image Preview */}
            <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">
                Image Preview
              </h3>
              <div className="flex justify-center">
                <img
                  src={preview}
                  alt="Meal preview"
                  className="max-w-full h-64 sm:h-80 md:h-96 object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>

            {/* Analysis Button */}
            <div className="text-center">
              <button
                onClick={handleAnalyze}
                disabled={loading === "ai"}
                className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 sm:py-6 px-8 sm:px-12 rounded-2xl text-lg sm:text-xl shadow-xl hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading === "ai" ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="animate-spin rounded-full h-5 w-5 sm:h-6 sm:w-6 border-b-2 border-white"></div>
                    <span>Analyzing with AI...</span>
                  </div>
                ) : (
                  "Analyze with AI Vision"
                )}
              </button>
            </div>

            {/* Back Button */}
            <div className="text-center">
              <button
                onClick={resetAnalysis}
                className="text-gray-600 hover:text-gray-800 font-medium text-base sm:text-lg"
              >
                ← Choose Different Image
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Results */}
        {step === 3 && analysisResult && (
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">
              Analysis Complete!
            </h3>
            <div className="text-center">
              <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
                Redirecting to results page...
              </p>
              <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-blue-500 mx-auto"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
