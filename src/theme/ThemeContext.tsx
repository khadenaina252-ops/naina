import React, { createContext, useContext, useEffect, useState } from "react";

import { doc, getDoc, setDoc } from "firebase/firestore";

import { auth, db } from "../firebaseConfig";

export type ThemeMode = "light" | "dark" | "default";

type ThemeColors = {
  background: string;
  card: string;
  text: string;
  secondaryText: string;
  border: string;
  primary: string;
};

type ThemeContextType = {
  theme: ThemeMode;
  colors: ThemeColors;
  setTheme: (theme: ThemeMode) => Promise<void>;
};

const darkColors: ThemeColors = {
  background: "#0F172A",
  card: "#1E293B",
  text: "#FFFFFF",
  secondaryText: "#94A3B8",
  border: "#334155",
  primary: "#2563EB",
};

const lightColors: ThemeColors = {
  background: "#F8FAFC",
  card: "#FFFFFF",
  text: "#0F172A",
  secondaryText: "#64748B",
  border: "#E2E8F0",
  primary: "#2563EB",
};

const defaultColors: ThemeColors = {
  background: "#0F172A",
  card: "#1E293B",
  text: "#FFFFFF",
  secondaryText: "#94A3B8",
  border: "#334155",
  primary: "#2563EB",
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("default");

  const [colors, setColors] = useState<ThemeColors>(defaultColors);

  // Apply colors according to selected theme
  const applyTheme = (selectedTheme: ThemeMode) => {
    if (selectedTheme === "light") {
      setColors(lightColors);
    } else if (selectedTheme === "dark") {
      setColors(darkColors);
    } else {
      setColors(defaultColors);
    }
  };

  // Load saved theme
  useEffect(() => {
    const loadTheme = async () => {
      const user = auth.currentUser;

      if (!user) {
        applyTheme("default");
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, "users", user.uid));

        if (userDoc.exists()) {
          const data = userDoc.data();

          if (
            data.theme === "light" ||
            data.theme === "dark" ||
            data.theme === "default"
          ) {
            setThemeState(data.theme);
            applyTheme(data.theme);
            return;
          }
        }

        applyTheme("default");
      } catch (error) {
        console.log("Theme loading error:", error);
        applyTheme("default");
      }
    };

    loadTheme();
  }, []);

  // Change and save theme
  const setTheme = async (newTheme: ThemeMode) => {
    setThemeState(newTheme);

    // Immediately change UI
    applyTheme(newTheme);

    const user = auth.currentUser;

    if (!user) {
      return;
    }

    try {
      await setDoc(
        doc(db, "users", user.uid),
        {
          theme: newTheme,
        },
        {
          merge: true,
        },
      );
    } catch (error) {
      console.log("Theme saving error:", error);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        colors,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
