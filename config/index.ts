import appConfig from "./app.json";

export interface AppConfig {
  site: {
    title: string;
    subtitle: string;
    description: string;
    url: string;
    language: string;
    githubUrl?: string;
  };
  meta: {
    title: string;
    description: string;
    keywords: string[];
    author: string;
    ogImage: string;
  };
  colors: {
    light: {
      background: string;
      foreground: string;
      primary: string;
      border: string;
    };
    dark: {
      background: string;
      foreground: string;
      primary: string;
      border: string;
    };
  };
  footer: {
    text: string;
    links: Array<{
      label: string;
      url: string;
    }>;
  };
  analytics: {
    umami?: {
      websiteId: string;
      scriptUrl: string;
    };
    aptabase?: {
      appKey: string;
    };
  };
  categoryOrder: string[];
}

export const config = appConfig as AppConfig;

