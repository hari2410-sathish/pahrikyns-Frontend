// src/contexts/UIContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const UIContext = createContext();

export function UIProvider({ children }) {
  const [uiMode, setUiMode] = useState(() => {
    const saved = localStorage.getItem("uiMode");
    if (saved === "neon" || saved === "ats") return saved;
    // default based on route: admin -> corporate(ats), student -> neon
    const path = window.location.pathname;
    if (path.startsWith("/admin")) return "ats";
    return "neon";
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("uiTheme");
    if (saved === "light" || saved === "dark") return saved;
    // ATS = light by default, Neon = dark
    return uiMode === "ats" ? "light" : "dark";
  });

  useEffect(() => {
    localStorage.setItem("uiMode", uiMode);
  }, [uiMode]);

  useEffect(() => {
    localStorage.setItem("uiTheme", theme);
  }, [theme]);

  const value = {
    uiMode,        // "neon" | "ats"
    setUiMode,
    theme,         // "dark" | "light"
    setTheme,
  };

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  return useContext(UIContext);
}
