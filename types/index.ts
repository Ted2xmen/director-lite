export interface Tool {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
  tags?: string[];
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface ToolsConfig {
  categories: Category[];
  tools: Tool[];
}

export interface Prompt {
  id: string;
  title: string;
  content: string;
  category: string;
  createdAt: string;
}

export interface PromptCategory {
  id: string;
  name: string;
}

export const DEFAULT_PROMPT_CATEGORIES: PromptCategory[] = [
  { id: "coding", name: "Coding" },
  { id: "writing", name: "Writing" },
  { id: "analysis", name: "Analysis" },
  { id: "creative", name: "Creative" },
  { id: "other", name: "Other" },
];

