"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAnalysis } from "@/contexts/AnalysisContext";
import { useUser } from "@/contexts/UserContext";

export default function ResultsPage() {
  const router = useRouter();
  const { currentResult, addToHistory } = useAnalysis();
  const { userData } = useUser();
  const hasAddedToHistory = React.useRef(false);

  React.useEffect(() => {
    if (!currentResult) {
      router.push("/analyze");
      return;
    }

    // Add to history only once when results are shown
    if (!hasAddedToHistory.current) {
      addToHistory(currentResult);
      hasAddedToHistory.current = true;
    }
  }, [currentResult, addToHistory, router]);

  if (!currentResult) {
    return null;
  }

  const getVerdictIcon = (verdict: string) => {
    if (verdict === "healthy") return "✅";
    if (verdict === "unhealthy") return "❌";
    return "⚠️"; // moderate
  };

  const getVerdictColor = (verdict: string) => {
    if (verdict === "healthy") return "from-green-500 to-emerald-500";
    if (verdict === "unhealthy") return "from-red-500 to-pink-500";
    return "from-yellow-500 to-orange-500"; // moderate
  };

  const getVerdictText = (verdict: string) => {
    if (verdict === "healthy") return "Healthy Choice!";
    if (verdict === "unhealthy") return "Needs Improvement";
    return "Moderate Choice";
  };

  const getVerdictDescription = (verdict: string) => {
    if (verdict === "healthy") return "Great job choosing nutritious foods!";
    if (verdict === "unhealthy")
      return "Consider healthier alternatives for better nutrition.";
    return "This meal has mixed nutritional value. Consider making some adjustments.";
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case "high":
        return "text-green-600 bg-green-100";
      case "medium":
        return "text-yellow-600 bg-yellow-100";
      case "low":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getConfidenceText = (confidence: string) => {
    if (confidence === "high") return "High Confidence";
    if (confidence === "medium") return "Medium Confidence";
    if (confidence === "low") return "Low Confidence";
    return "Unknown Confidence";
  };

  const renderMacroBreakdown = (macroBreakdown: any) => {
    if (typeof macroBreakdown === "string") {
      return <p>{macroBreakdown}</p>;
    }

    if (typeof macroBreakdown === "object" && macroBreakdown !== null) {
      return (
        <div className="space-y-2">
          {Object.entries(macroBreakdown as Record<string, string>).map(
            ([key, value]) => (
              <div key={key} className="flex justify-between items-center">
                <span className="capitalize font-medium text-gray-700">
                  {key}:
                </span>
                <span className="font-semibold text-blue-600">{value}</span>
              </div>
            )
          )}
        </div>
      );
    }

    return <p>Macro breakdown not available</p>;
  };

  const safeRender = (value: any, fallback: string = "Not available") => {
    if (value === null || value === undefined) {
      return fallback;
    }

    if (typeof value === "string") {
      return value;
    }

    if (typeof value === "number") {
      return value.toString();
    }

    if (typeof value === "object") {
      return JSON.stringify(value);
    }

    return String(value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4 py-6 sm:py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Analysis Results
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 px-4">
              Here's what our AI Health Coach found
            </p>
          </div>
        </div>

        {/* Verdict Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 md:p-12 mb-6 sm:mb-8 text-center">
          <div
            className={`w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-4 sm:mb-6 rounded-full bg-gradient-to-r ${getVerdictColor(
              currentResult.verdict
            )} flex items-center justify-center text-3xl sm:text-4xl md:text-5xl shadow-lg`}
          >
            {getVerdictIcon(currentResult.verdict)}
          </div>

          <h2
            className={`text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 ${
              currentResult.verdict === "healthy"
                ? "text-green-600"
                : currentResult.verdict === "unhealthy"
                ? "text-red-600"
                : "text-yellow-600"
            }`}
          >
            {getVerdictText(currentResult.verdict)}
          </h2>

          <p className="text-lg sm:text-xl text-gray-600 mb-4 sm:mb-6 px-4">
            {getVerdictDescription(currentResult.verdict)}
          </p>
        </div>

        {/* Additional Nutritional Information */}
        {currentResult.nutritionalInsights && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl mb-6 sm:mb-8">
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 sm:mb-6">
              Nutritional Insights
            </h3>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 sm:p-6 border-l-4 border-purple-500">
              <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
                {safeRender(currentResult.nutritionalInsights)}
              </p>
            </div>
          </div>
        )}

        {/* Nutrition Details Grid */}
        {(currentResult.calorieEstimate ||
          currentResult.macroBreakdown ||
          currentResult.healthScore) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {currentResult.calorieEstimate && (
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-xl text-center">
                <h4 className="text-base sm:text-lg font-semibold text-gray-700 mb-2 sm:mb-3">
                  Calorie Estimate
                </h4>
                <p className="text-xl sm:text-2xl font-bold text-blue-600">
                  {safeRender(currentResult.calorieEstimate)}
                </p>
              </div>
            )}

            {currentResult.macroBreakdown && (
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-xl text-center">
                <h4 className="text-base sm:text-lg font-semibold text-gray-700 mb-2 sm:mb-3">
                  Macro Breakdown
                </h4>
                <div className="text-sm sm:text-lg text-gray-800">
                  {renderMacroBreakdown(currentResult.macroBreakdown)}
                </div>
              </div>
            )}

            {currentResult.healthScore && (
              <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-xl text-center">
                <h4 className="text-base sm:text-lg font-semibold text-gray-700 mb-2 sm:mb-3">
                  Health Score
                </h4>
                <div className="text-2xl sm:text-3xl font-bold text-green-600 mb-2">
                  {safeRender(currentResult.healthScore)}/10
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 h-2 rounded-full"
                    style={{
                      width: `${
                        (Number(currentResult.healthScore) / 10) * 100
                      }%`,
                    }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Results Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
          {/* Confidence Score */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 sm:mb-6">
              Confidence Level
            </h3>
            <div
              className={`inline-block px-4 sm:px-6 py-2 sm:py-3 rounded-full text-base sm:text-lg font-semibold ${getConfidenceColor(
                currentResult.confidence
              )}`}
            >
              {getConfidenceText(currentResult.confidence)}
            </div>
            <p className="text-gray-600 mt-3 sm:mt-4 text-base sm:text-lg">
              {currentResult.confidence === "high" &&
                "Our AI is very confident in this assessment."}
              {currentResult.confidence === "medium" &&
                "Our AI has moderate confidence in this assessment."}
              {currentResult.confidence === "low" &&
                "Our AI has limited confidence in this assessment."}
            </p>
          </div>

          {/* User Context */}
          {userData && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 sm:mb-6">
                Based on Your Profile
              </h3>
              <div className="space-y-3 sm:space-y-4">
                <div className="flex justify-between items-center p-3 sm:p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-600 text-base sm:text-lg">
                    BMI:
                  </span>
                  <span className="text-xl sm:text-2xl font-bold text-blue-600">
                    {userData.bmi.toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 sm:p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-600 text-base sm:text-lg">
                    Goal:
                  </span>
                  <span className="text-lg sm:text-xl font-semibold text-green-600 capitalize">
                    {userData.goal}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Recommendation */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 sm:mb-6">
            Personalized Recommendation
          </h3>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 sm:p-6 border-l-4 border-blue-500">
            <p className="text-gray-800 text-base sm:text-lg leading-relaxed">
              {currentResult.recommendation}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <button
            onClick={() => router.push("/analyze")}
            className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 sm:py-6 px-6 sm:px-8 rounded-2xl text-lg sm:text-xl shadow-xl hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300"
          >
            Try Another Image
          </button>

          <button
            onClick={() => router.push("/progress")}
            className="w-full bg-white text-gray-700 font-bold py-4 sm:py-6 px-6 sm:px-8 rounded-2xl border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 text-lg sm:text-xl shadow-xl"
          >
            View Progress History
          </button>
        </div>
      </div>
    </div>
  );
}
