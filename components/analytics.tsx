"use client";

import { useEffect } from "react";
import { config } from "@/config";

export function Analytics() {
  useEffect(() => {
    // Umami Analytics
    if (config.analytics.umami?.websiteId && config.analytics.umami.scriptUrl) {
      const script = document.createElement("script");
      script.defer = true;
      script.src = config.analytics.umami.scriptUrl;
      script.setAttribute("data-website-id", config.analytics.umami.websiteId);
      document.head.appendChild(script);
    }

    // Aptabase (web SDK) – optional: you can wire this with their JS SDK if needed
    // For now we just keep the key in config so you can initialize it where appropriate.
  }, []);

  return null;
}
