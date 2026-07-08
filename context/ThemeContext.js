"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { KEYS } from "@/lib/storage";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  // İlk yüklemede kayıtlı tercihi geri yükle
  useEffect(() => {
    let saved = null;
    try {
      saved = window.localStorage.getItem(KEYS.theme);
    } catch {
      saved = null;
    }
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
    } else if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
  }, []);

  // Tema değişince <html data-theme> ve localStorage güncellenir
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(KEYS.theme, theme);
    } catch {
      /* yoksay */
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme, ThemeProvider içinde kullanılmalı.");
  return ctx;
}
