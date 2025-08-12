"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserContext";

export default function HomePage() {
  const router = useRouter();
  const { userData } = useUser();

  const handleGetStarted = () => {
    if (userData && userData.height > 0 && userData.weight > 0) {
      router.push("/analyze");
    } else {
      router.push("/personalize");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 px-4 py-16">
      <div className="max-w-4xl w-full">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="mb-2">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              Welcome to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-500">
                NutriLens
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Your AI-powered health coach for personalized nutrition insights
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Personalized Experience
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Get tailored recommendations based on your BMI, health goals, and
              nutritional needs
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              AI-Powered Analysis
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Advanced OCR and AI technology to analyze your meals with
              confidence scoring
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Progress Tracking
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Monitor your nutrition journey and build healthy habits over time
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <button
            onClick={handleGetStarted}
            className="bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-6 px-12 rounded-2xl text-xl shadow-2xl hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300"
          >
            {userData && userData.height > 0 && userData.weight > 0
              ? "Continue to Analysis"
              : "Get Started Today"}
          </button>
        </div>
      </div>
    </div>
  );
}
