import fs from "fs";
import { createContentManager } from "./content";
import { Prompt } from "@/types";

const promptsManager = createContentManager<Prompt>({
  directory: "content/prompts",
  frontMatterFields: [
    { key: "title", type: "string", default: "Untitled" },
    { key: "category", type: "string", default: "other" },
  ],
  slugField: "title",
  transform: (id, data, body, stats) => ({
    id,
    title: String(data.title),
    category: String(data.category),
    content: body,
    createdAt: stats.birthtime.toISOString(),
  }),
  serialize: (item) => ({
    frontMatter: {
      title: item.title,
      category: item.category,
    },
    body: item.content || "",
  }),
});

export const getPrompts = promptsManager.getAll;
export const getPromptById = promptsManager.getById;
export const createPrompt = (prompt: { title: string; category: string; content: string }) =>
  promptsManager.create(prompt as Omit<Prompt, "id">);
export const updatePrompt = promptsManager.update;
export const deletePrompt = promptsManager.remove;

// Re-export fs for type compatibility
export { fs };
