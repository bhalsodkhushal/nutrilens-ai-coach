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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50 px-4 py-8 sm:py-16">
      <div className="max-w-6xl w-full">
        {/* Hero Section */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="mb-4 sm:mb-6">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              Welcome to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-blue-500">
                NutriLens
              </span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              Your AI-powered health coach for personalized nutrition insights
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <span className="text-xl sm:text-2xl">🎯</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
              Personalized Experience
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Get tailored recommendations based on your BMI, health goals, and
              nutritional needs
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <span className="text-xl sm:text-2xl">🔍</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
              Text Analysis
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Upload ingredient lists and get AI-powered nutrition insights with
              detailed recommendations
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <span className="text-xl sm:text-2xl">📸</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
              Image Analysis
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Take a photo of your meal and let AI identify ingredients for
              instant nutrition analysis
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 text-center hover:shadow-2xl transition-shadow duration-300">
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <span className="text-xl sm:text-2xl">📊</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
              Progress Tracking
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Monitor your nutrition journey and build healthy habits over time
            </p>
          </div>
        </div>

        {/* Analysis Options */}
        {userData && userData.height > 0 && userData.weight > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <span className="text-2xl sm:text-3xl">🔍</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
                Text Analysis
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-6 leading-relaxed">
                Perfect for when you have ingredient lists or want to analyze
                specific foods
              </p>
              <button
                onClick={() => router.push("/analyze")}
                className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:from-blue-600 hover:to-indigo-600 transform hover:scale-105 transition-all duration-300 text-base sm:text-lg"
              >
                Start Text Analysis
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 text-center hover:shadow-2xl transition-shadow duration-300">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <span className="text-2xl sm:text-3xl">📸</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
                Image Analysis
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-6 leading-relaxed">
                Simply take a photo of your meal and get instant AI-powered
                insights
              </p>
              <button
                onClick={() => router.push("/image-analyze")}
                className="w-full sm:w-auto bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 text-base sm:text-lg"
              >
                Start Image Analysis
              </button>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="text-center">
          <button
            onClick={handleGetStarted}
            className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 sm:py-6 px-8 sm:px-12 rounded-2xl text-lg sm:text-xl shadow-2xl hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300"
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
