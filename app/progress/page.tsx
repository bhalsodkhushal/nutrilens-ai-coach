"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAnalysis } from "@/contexts/AnalysisContext";
import { useUser } from "@/contexts/UserContext";

export default function ProgressPage() {
  const router = useRouter();
  const { analysisHistory, clearHistory, removeDuplicates } = useAnalysis();
  const { userData } = useUser();

  const [filter, setFilter] = useState<
    "all" | "healthy" | "moderate" | "unhealthy"
  >("all");

  // Auto-clean duplicates on mount if detected
  useEffect(() => {
    if (analysisHistory.length > 0) {
      const hasDuplicates =
        analysisHistory.length !==
        analysisHistory.filter((item, index, self) => {
          // First, try to find by ID
          const idIndex = self.findIndex((t) => t.id === item.id);
          if (idIndex !== index) return false;

          // If no ID duplicate, check for timestamp + imageUrl duplicates (in case IDs are different)
          const timestampImageIndex = self.findIndex(
            (t) =>
              t.timestamp.getTime() === item.timestamp.getTime() &&
              t.imageUrl === item.imageUrl
          );
          return timestampImageIndex === index;
        }).length;

      if (hasDuplicates) {
        removeDuplicates();
      }
    }
  }, []); // Only run once on mount

  // Calculate stats
  const totalAnalyses = analysisHistory.length;
  const healthyCount = analysisHistory.filter(
    (item) => item.verdict === "healthy"
  ).length;
  const unhealthyCount = analysisHistory.filter(
    (item) => item.verdict === "unhealthy"
  ).length;
  const moderateCount = analysisHistory.filter(
    (item) => item.verdict === "moderate"
  ).length;
  const healthyPercentage =
    totalAnalyses > 0 ? Math.round((healthyCount / totalAnalyses) * 100) : 0;

  // Check for duplicates
  const hasDuplicates =
    analysisHistory.length !==
    analysisHistory.filter((item, index, self) => {
      // First, try to find by ID
      const idIndex = self.findIndex((t) => t.id === item.id);
      if (idIndex !== index) return false;

      // If no ID duplicate, check for timestamp + imageUrl duplicates (in case IDs are different)
      const timestampImageIndex = self.findIndex(
        (t) =>
          t.timestamp.getTime() === item.timestamp.getTime() &&
          t.imageUrl === item.imageUrl
      );
      return timestampImageIndex === index;
    }).length;

  // Filter history based on selected filter
  const filteredHistory = analysisHistory.filter((item) => {
    if (filter === "all") return true;
    return item.verdict === filter;
  });

  const getVerdictIcon = (verdict: string) => {
    if (verdict === "healthy") return "✅";
    if (verdict === "unhealthy") return "❌";
    return "⚠️"; // moderate
  };

  const getVerdictColor = (verdict: string) => {
    if (verdict === "healthy") return "text-green-600";
    if (verdict === "unhealthy") return "text-red-600";
    return "text-yellow-600"; // moderate
  };

  const getConfidenceColor = (confidence: string) => {
    switch (confidence) {
      case "high":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  if (!userData) {
    router.push("/personalize");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4 py-6 sm:py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Progress Tracker
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 px-4">
              Monitor your nutrition journey and build healthy habits
            </p>
          </div>
        </div>

        {/* Duplicate Warning */}
        {hasDuplicates && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-yellow-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  Duplicate entries detected
                </h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>
                    We found duplicate entries in your analysis history. Click
                    "Clean Up Duplicates" below to remove them.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2 sm:mb-3">
              {totalAnalyses}
            </div>
            <div className="text-base sm:text-lg text-gray-600">
              Total Analyses
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="text-3xl sm:text-4xl font-bold text-green-600 mb-2 sm:mb-3">
              {healthyCount}
            </div>
            <div className="text-base sm:text-lg text-gray-600">
              Healthy Choices
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="text-3xl sm:text-4xl font-bold text-purple-600 mb-2 sm:mb-3">
              {moderateCount}
            </div>
            <div className="text-base sm:text-lg text-gray-600">
              Moderate Choices
            </div>
          </div>
        </div>

        {/* Progress Summary */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl mb-6 sm:mb-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4 sm:mb-6">
            Progress Summary
          </h3>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-2 sm:mb-4">
              {healthyPercentage}%
            </div>
            <p className="text-base sm:text-lg text-gray-600">
              {healthyPercentage >= 80
                ? "Excellent! You're making great choices!"
                : healthyPercentage >= 60
                ? "Good progress! Keep it up!"
                : healthyPercentage >= 40
                ? "You're on the right track!"
                : "Every healthy choice counts! Keep going!"}
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-xl mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            {[
              { value: "all", label: "All", count: totalAnalyses },
              { value: "healthy", label: "Healthy", count: healthyCount },
              { value: "moderate", label: "Moderate", count: moderateCount },
              { value: "unhealthy", label: "Unhealthy", count: unhealthyCount },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setFilter(tab.value as any)}
                className={`flex-1 py-3 sm:py-4 px-4 sm:px-6 rounded-xl text-base sm:text-lg font-medium transition-all duration-200 ${
                  filter === tab.value
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {/* Analysis History */}
        <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
          {filteredHistory.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-xl text-center">
              <div className="text-5xl sm:text-6xl mb-4 sm:mb-6">📸</div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 sm:mb-4">
                No analyses yet
              </h3>
              <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 px-4">
                Start by analyzing your first meal to track your progress!
              </p>
            </div>
          ) : (
            filteredHistory.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                  {/* Image */}
                  <div className="flex-shrink-0 mx-auto sm:mx-0">
                    <img
                      src={item.imageUrl}
                      alt="Meal"
                      className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl shadow-lg"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4 space-y-2 sm:space-y-0">
                      <div className="flex items-center justify-center sm:justify-start space-x-2 sm:space-x-3">
                        <span
                          className={`text-2xl sm:text-3xl ${getVerdictColor(
                            item.verdict
                          )}`}
                        >
                          {getVerdictIcon(item.verdict)}
                        </span>
                        <span
                          className={`text-lg sm:text-xl font-semibold capitalize ${getVerdictColor(
                            item.verdict
                          )}`}
                        >
                          {item.verdict}
                        </span>
                      </div>
                      <span
                        className={`inline-block px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-semibold ${getConfidenceColor(
                          item.confidence
                        )}`}
                      >
                        {item.confidence}
                      </span>
                    </div>

                    <p className="text-gray-800 text-base sm:text-lg mb-3 sm:mb-4 line-clamp-2">
                      {item.recommendation}
                    </p>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs sm:text-sm text-gray-500 space-y-2 sm:space-y-0">
                      <span className="font-medium">
                        {formatDate(item.timestamp)}
                      </span>
                      {item.ingredients && (
                        <span className="text-blue-600 font-medium cursor-pointer hover:text-blue-800">
                          View Ingredients
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <button
            onClick={() => router.push("/analyze")}
            className="bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-6 px-8 rounded-2xl text-xl shadow-xl hover:from-green-600 hover:to-blue-600 transition-all duration-200"
          >
            Analyze New Meal
          </button>

          <button
            onClick={() => router.push("/")}
            className="bg-white text-gray-700 font-bold py-6 px-8 rounded-2xl border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 text-xl shadow-xl"
          >
            Back to Home
          </button>
        </div>

        {/* Clear History Button */}
        {totalAnalyses > 0 && (
          <div className="text-center space-y-4">
            <button
              onClick={() => {
                if (
                  window.confirm(
                    "Are you sure you want to clear all analysis history? This action cannot be undone."
                  )
                ) {
                  clearHistory();
                }
              }}
              className="text-red-600 hover:text-red-800 text-lg underline font-medium"
            >
              Clear History
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
