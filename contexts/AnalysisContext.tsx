"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export interface AnalysisResult {
  id: string;
  timestamp: Date;
  imageUrl: string;
  verdict: "healthy" | "unhealthy" | "moderate";
  confidence: "high" | "medium" | "low";
  recommendation: string;
  ingredients?: string;
  nutritionalInsights?: string;
  calorieEstimate?: string;
  macroBreakdown?: string | Record<string, string>;
  healthScore?: number;
}

interface AnalysisContextType {
  currentResult: AnalysisResult | null;
  setCurrentResult: (result: AnalysisResult | null) => void;
  analysisHistory: AnalysisResult[];
  addToHistory: (result: AnalysisResult) => void;
  clearHistory: () => void;
  removeDuplicates: () => void;
}

const AnalysisContext = createContext<AnalysisContextType | undefined>(
  undefined
);

export const AnalysisProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(
    null
  );
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisResult[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage only on the client side
  useEffect(() => {
    try {
      const saved = localStorage.getItem("analysisHistory");
      if (saved) {
        const parsed = JSON.parse(saved).map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp),
        }));
        // Remove duplicates based on ID, timestamp, and imageUrl
        const uniqueHistory = parsed.filter(
          (item: any, index: number, self: any[]) => {
            // First, try to find by ID
            const idIndex = self.findIndex((t: any) => t.id === item.id);
            if (idIndex !== index) return false;

            // If no ID duplicate, check for timestamp + imageUrl duplicates (in case IDs are different)
            const timestampImageIndex = self.findIndex(
              (t: any) =>
                t.timestamp.getTime() === item.timestamp.getTime() &&
                t.imageUrl === item.imageUrl
            );
            return timestampImageIndex === index;
          }
        );
        setAnalysisHistory(uniqueHistory);
      }
    } catch (error) {
      console.error("Error loading analysis history from localStorage:", error);
    }
    setIsLoaded(true);
  }, []);

  const addToHistory = (result: AnalysisResult) => {
    // Check if this result already exists in history to prevent duplicates
    const existingIndex = analysisHistory.findIndex(
      (item) => item.id === result.id
    );

    if (existingIndex !== -1) {
      // If it exists, update the existing entry instead of adding a duplicate
      const updatedHistory = [...analysisHistory];
      updatedHistory[existingIndex] = result;
      setAnalysisHistory(updatedHistory);
      try {
        localStorage.setItem("analysisHistory", JSON.stringify(updatedHistory));
      } catch (error) {
        console.error("Error saving analysis history to localStorage:", error);
      }
    } else {
      // If it's new, add it to the beginning of the history
      const newHistory = [result, ...analysisHistory];
      setAnalysisHistory(newHistory);
      try {
        localStorage.setItem("analysisHistory", JSON.stringify(newHistory));
      } catch (error) {
        console.error("Error saving analysis history to localStorage:", error);
      }
    }
  };

  const clearHistory = () => {
    setAnalysisHistory([]);
    try {
      localStorage.removeItem("analysisHistory");
    } catch (error) {
      console.error(
        "Error clearing analysis history from localStorage:",
        error
      );
    }
  };

  const removeDuplicates = () => {
    // Remove duplicates based on multiple criteria: ID, timestamp, and imageUrl
    const uniqueHistory = analysisHistory.filter((item, index, self) => {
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
    });

    setAnalysisHistory(uniqueHistory);
    try {
      localStorage.setItem("analysisHistory", JSON.stringify(uniqueHistory));
    } catch (error) {
      console.error(
        "Error saving deduplicated analysis history to localStorage:",
        error
      );
    }
  };

  // Don't render children until localStorage data is loaded
  if (!isLoaded) {
    return null;
  }

  return (
    <AnalysisContext.Provider
      value={{
        currentResult,
        setCurrentResult,
        analysisHistory,
        addToHistory,
        clearHistory,
        removeDuplicates,
      }}
    >
      {children}
    </AnalysisContext.Provider>
  );
};

export const useAnalysis = (): AnalysisContextType => {
  const context = useContext(AnalysisContext);
  if (context === undefined) {
    throw new Error("useAnalysis must be used within an AnalysisProvider");
  }
  return context;
};
