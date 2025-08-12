"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export interface UserData {
  height: number;
  weight: number;
  bmi: number;
  goal: "gain" | "lose" | "maintain";
  unitSystem: "metric" | "imperial";
}

interface UserContextType {
  userData: UserData | null;
  setUserData: (data: UserData) => void;
  calculateBMI: (
    height: number,
    weight: number,
    unitSystem: "metric" | "imperial"
  ) => number;
  isComplete: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const defaultUserData: UserData = {
  height: 0,
  weight: 0,
  bmi: 0,
  goal: "maintain",
  unitSystem: "metric",
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [userData, setUserDataState] = useState<UserData | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load data from localStorage only on the client side
  useEffect(() => {
    try {
      const saved = localStorage.getItem("userData");
      if (saved) {
        setUserDataState(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Error loading user data from localStorage:", error);
    }
    setIsLoaded(true);
  }, []);

  const setUserData = (data: UserData) => {
    setUserDataState(data);
    try {
      localStorage.setItem("userData", JSON.stringify(data));
    } catch (error) {
      console.error("Error saving user data to localStorage:", error);
    }
  };

  const calculateBMI = (
    height: number,
    weight: number,
    unitSystem: "metric" | "imperial"
  ): number => {
    if (unitSystem === "imperial") {
      // Convert to metric for BMI calculation
      const heightM = height * 0.0254; // inches to meters
      const weightKg = weight * 0.453592; // lbs to kg
      return weightKg / (heightM * heightM);
    } else {
      // Metric: height in cm, weight in kg
      const heightM = height / 100;
      return weight / (heightM * heightM);
    }
  };

  const isComplete =
    userData !== null && userData.height > 0 && userData.weight > 0;

  // Don't render children until localStorage data is loaded
  if (!isLoaded) {
    return null;
  }

  return (
    <UserContext.Provider
      value={{ userData, setUserData, calculateBMI, isComplete }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};
