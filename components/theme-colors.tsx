"use client";

import { useEffect } from "react";
import { config } from "@/config";

export function ThemeColors() {
  useEffect(() => {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");

    const colors = isDark ? config.colors.dark : config.colors.light;

    root.style.setProperty("--background", colors.background);
    root.style.setProperty("--foreground", colors.foreground);
    root.style.setProperty("--primary", colors.primary);
    root.style.setProperty("--border", colors.border);

    // Listen for theme changes
    const observer = new MutationObserver(() => {
      const isDarkNow = root.classList.contains("dark");
      const colorsNow = isDarkNow ? config.colors.dark : config.colors.light;
      root.style.setProperty("--background", colorsNow.background);
      root.style.setProperty("--foreground", colorsNow.foreground);
      root.style.setProperty("--primary", colorsNow.primary);
      root.style.setProperty("--border", colorsNow.border);
    });

    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return null;
}

