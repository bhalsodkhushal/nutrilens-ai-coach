import React from "react";
import type { Metadata } from "next";
import { UserProvider } from "@/contexts/UserContext";
import { AnalysisProvider } from "@/contexts/AnalysisContext";
import Navigation from "@/components/Navigation";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "NutriLens - AI Health Coach",
  description: "Your personal AI-powered health coach for nutrition analysis and personalized recommendations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <UserProvider>
          <AnalysisProvider>
            <div className="min-h-screen bg-gray-50">
              <Navigation />
              <main className="pt-16">
                {children}
              </main>
            </div>
          </AnalysisProvider>
        </UserProvider>
      </body>
    </html>
  );
}
