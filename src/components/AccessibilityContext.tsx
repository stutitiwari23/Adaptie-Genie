import React, { createContext, useContext, useEffect, useState } from "react";

export interface AccessibilityConfig {
  textToSpeech: boolean;
  highContrast: boolean;
  fontSize: number; // percentage (75–200)
  voiceSpeed: number; // percentage (50–200 corresponds to 0.5x–2x)
  colorBlindMode: string; // none | protanopia | deuteranopia | tritanopia
  animations: boolean;
  theme: "light" | "dark";
}

interface AccessibilityContextType {
  config: AccessibilityConfig;
  setConfig: React.Dispatch<React.SetStateAction<AccessibilityConfig>>;
  speak: (text: string) => void;
  stopSpeech: () => void;
  readAllVisibleText: () => void;
}

const defaultConfig: AccessibilityConfig = {
  textToSpeech: true,
  highContrast: false,
  fontSize: 100,
  voiceSpeed: 100,
  colorBlindMode: "none",
  animations: true,
  theme: "light",
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider = ({ children }: { children: React.ReactNode }) => {
  const [config, setConfig] = useState<AccessibilityConfig>(() => {
    const saved = localStorage.getItem("accessibilityConfig");
    return saved ? JSON.parse(saved) : defaultConfig;
  });

  useEffect(() => {
    // Persist
    localStorage.setItem("accessibilityConfig", JSON.stringify(config));

    // Apply changes to document
    const root = document.documentElement;

    // Theme (day/night)
    if (config.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    // High Contrast
    if (config.highContrast) {
      root.classList.add("high-contrast");
    } else {
      root.classList.remove("high-contrast");
    }

    // Font Size (using CSS variable scale)
    root.style.setProperty("--font-scale", `${config.fontSize / 100}`);

    // Color Blind Mode via palette classes
    root.classList.remove("protanopia", "deuteranopia", "tritanopia");
    if (config.colorBlindMode !== "none") {
      root.classList.add(config.colorBlindMode);
    }

    // Animations
    if (!config.animations) {
      root.classList.add("disable-animations");
    } else {
      root.classList.remove("disable-animations");
    }
  }, [config]);

  const ttsSupported = typeof window !== "undefined" && "speechSynthesis" in window;

  const stopSpeech = () => {
    if (!ttsSupported) return;
    try {
      window.speechSynthesis.cancel();
    } catch (e) {
      // Graceful no-op
      console.warn("SpeechSynthesis cancel failed or unsupported.", e);
    }
  };

  const speak = (text: string) => {
    if (!config.textToSpeech) return;
    if (!ttsSupported) return;

    // Cancel any current speech
    stopSpeech();

    const utterance = new SpeechSynthesisUtterance(text);
    // Speed: 50% to 200% -> 0.5 to 2.0
    utterance.rate = Math.max(0.5, Math.min(2, config.voiceSpeed / 100));
    window.speechSynthesis.speak(utterance);
  };

  const readAllVisibleText = () => {
    if (!config.textToSpeech) return;
    if (!ttsSupported) return;

    const visibleText = document.body?.innerText?.trim();
    if (!visibleText) return;

    stopSpeech();

    const utterance = new SpeechSynthesisUtterance(visibleText);
    utterance.rate = Math.max(0.5, Math.min(2, config.voiceSpeed / 100));
    window.speechSynthesis.speak(utterance);
  };

  return (
    <AccessibilityContext.Provider value={{ config, setConfig, speak, stopSpeech, readAllVisibleText }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider");
  }
  return context;
};