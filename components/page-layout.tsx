"use client";

import { ReactNode } from "react";
import { Header } from "./header";
import { config as appConfig } from "@/config";

interface PageLayoutProps {
  children: ReactNode;
  showFooter?: boolean;
}

export function PageLayout({ children, showFooter = false }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header title={appConfig.site.title} />

      <main className="flex-1 w-full">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
          {children}
        </div>
      </main>

      {showFooter && (
        <footer className="border-t border-foreground/10 mt-auto">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
            <p className="text-xs uppercase tracking-wide text-foreground/40 text-center">
              {appConfig.footer.text}
            </p>
            {appConfig.footer.links.length > 0 && (
              <div className="flex justify-center gap-6 mt-4">
                {appConfig.footer.links.map((link, index) => (
                  <a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-wide text-foreground/40 hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </footer>
      )}
    </div>
  );
}
