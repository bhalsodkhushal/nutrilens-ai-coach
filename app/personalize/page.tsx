"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/UserContext";
import BackButton from "@/components/BackButton";

export default function PersonalizePage() {
  const router = useRouter();
  const { userData, setUserData, calculateBMI } = useUser();

  const [formData, setFormData] = useState({
    height: userData?.height || 0,
    weight: userData?.weight || 0,
    goal: userData?.goal || ("maintain" as const),
    unitSystem: userData?.unitSystem || ("metric" as const),
  });

  const [bmi, setBmi] = useState(userData?.bmi || 0);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (formData.height > 0 && formData.weight > 0) {
      const calculatedBMI = calculateBMI(
        formData.height,
        formData.weight,
        formData.unitSystem
      );
      setBmi(calculatedBMI);
    }
  }, [formData.height, formData.weight, formData.unitSystem, calculateBMI]);

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (formData.height <= 0) {
      newErrors.height = "Height must be greater than 0";
    }
    if (formData.weight <= 0) {
      newErrors.weight = "Weight must be greater than 0";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const userDataToSave = {
      ...formData,
      bmi: bmi,
    };

    setUserData(userDataToSave);
    router.push("/analyze");
  };

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: "Underweight", color: "text-blue-600" };
    if (bmi < 25) return { category: "Normal weight", color: "text-green-600" };
    if (bmi < 30) return { category: "Overweight", color: "text-yellow-600" };
    return { category: "Obese", color: "text-red-600" };
  };

  const bmiInfo = bmi > 0 ? getBMICategory(bmi) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4 py-6 sm:py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header with Back Button */}
        <div className="mb-6 sm:mb-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
              Personalize Your Experience
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 px-4">
              Help us provide better recommendations for your health goals
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Unit System Toggle */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
            <label className="block text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
              Unit System
            </label>
            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                type="button"
                onClick={() => handleInputChange("unitSystem", "metric")}
                className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-200 cursor-default ${
                  formData.unitSystem === "metric"
                    ? "bg-white text-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Metric (cm, kg)
              </button>
              {/* <button
                type="button"
                onClick={() => handleInputChange("unitSystem", "imperial")}
                className={`flex-1 py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                  formData.unitSystem === "imperial"
                    ? "bg-white text-blue-600 shadow-md"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Imperial (in, lbs)
              </button> */}
            </div>
          </div>

          {/* Height and Weight */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-3">
                  Height
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={formData.height || ""}
                    onChange={(e) =>
                      handleInputChange(
                        "height",
                        parseFloat(e.target.value) || 0
                      )
                    }
                    className={`w-full px-4 py-3 border-2 rounded-xl text-lg font-medium transition-all duration-200 ${
                      errors.height
                        ? "border-red-300 bg-red-50"
                        : "border-gray-200 focus:border-blue-500 focus:bg-blue-50"
                    }`}
                    placeholder={
                      formData.unitSystem === "metric" ? "170" : "67"
                    }
                  />
                  <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                    {formData.unitSystem === "metric" ? "cm" : "in"}
                  </span>
                </div>
                {errors.height && (
                  <p className="text-red-600 text-sm mt-2">{errors.height}</p>
                )}
              </div>

              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-3">
                  Weight
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={formData.weight || ""}
                    onChange={(e) =>
                      handleInputChange(
                        "weight",
                        parseFloat(e.target.value) || 0
                      )
                    }
                    className={`w-full px-4 py-3 border-2 rounded-xl text-lg font-medium transition-all duration-200 ${
                      errors.weight
                        ? "border-red-300 bg-red-50"
                        : "border-gray-200 focus:border-blue-500 focus:bg-blue-50"
                    }`}
                    placeholder={
                      formData.unitSystem === "metric" ? "70" : "154"
                    }
                  />
                  <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
                    {formData.unitSystem === "metric" ? "kg" : "lbs"}
                  </span>
                </div>
                {errors.weight && (
                  <p className="text-red-600 text-sm mt-2">{errors.weight}</p>
                )}
              </div>
            </div>

            {/* BMI Display */}
            {bmi > 0 && (
              <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                <div className="text-center">
                  <p className="text-gray-600 text-lg mb-2">Your BMI</p>
                  <div className="text-4xl font-bold text-blue-600 mb-2">
                    {bmi.toFixed(1)}
                  </div>
                  <p className={`text-lg font-semibold ${bmiInfo?.color}`}>
                    {bmiInfo?.category}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Health Goal */}
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <label className="block text-lg font-semibold text-gray-900 mb-4">
              Health Goal
            </label>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { value: "lose", label: "Lose Weight", icon: "⬇️" },
                { value: "maintain", label: "Maintain Weight", icon: "➡️" },
                { value: "gain", label: "Gain Weight", icon: "⬆️" },
              ].map((goal) => (
                <button
                  key={goal.value}
                  type="button"
                  onClick={() => handleInputChange("goal", goal.value as any)}
                  className={`p-6 rounded-xl border-2 transition-all duration-200 ${
                    formData.goal === goal.value
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="text-3xl mb-3">{goal.icon}</div>
                  <div className="font-semibold">{goal.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold py-4 px-12 rounded-2xl text-xl shadow-xl hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300"
            >
              Continue to Analysis
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
