import { createContentManager, createJsonManager } from "./content";
import { Tool, Category } from "@/types";
import fs from "fs";
import path from "path";

// Tools Manager (Markdown files)
const toolsManager = createContentManager<Tool>({
  directory: "content/tools",
  frontMatterFields: [
    { key: "name", type: "string", default: "Untitled" },
    { key: "url", type: "string", default: "" },
    { key: "category", type: "string", default: "other" },
    { key: "tags", type: "array", default: [] },
  ],
  slugField: "name",
  transform: (id, data, body) => ({
    id,
    name: String(data.name),
    url: String(data.url),
    category: String(data.category),
    description: body,
    tags: (data.tags as string[]) || [],
  }),
  serialize: (item) => ({
    frontMatter: {
      name: item.name,
      url: item.url,
      category: item.category,
      tags: item.tags,
    },
    body: item.description || "",
  }),
});

// Helper function to slugify
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

// Helper function to read JSON tools directly
function getJsonTools(): Tool[] {
  const jsonPath = path.join(process.cwd(), "content/tools/_tools.json");
  
  if (!fs.existsSync(jsonPath)) {
    return [];
  }
  
  try {
    const content = fs.readFileSync(jsonPath, "utf-8");
    const jsonTools = JSON.parse(content) as Array<Omit<Tool, "id"> & { id?: string }>;
    
    return jsonTools.map((tool) => ({
      id: tool.id || slugify(tool.name),
      name: tool.name,
      url: tool.url,
      category: tool.category,
      description: tool.description || "",
      tags: tool.tags || [],
    }));
  } catch {
    return [];
  }
}

// Combined getTools - reads both markdown and JSON
export function getTools(): Tool[] {
  const markdownTools = toolsManager.getAll();
  const jsonTools = getJsonTools();
  
  // Merge and deduplicate by id
  const allTools = [...markdownTools, ...jsonTools];
  const uniqueTools = Array.from(
    new Map(allTools.map((tool) => [tool.id, tool])).values()
  );
  
  return uniqueTools;
}

// Other functions remain the same (work with markdown only)
export const getToolById = toolsManager.getById;
export const createTool = (tool: Omit<Tool, "id">) => toolsManager.create(tool);
export const updateTool = toolsManager.update;
export const deleteTool = toolsManager.remove;

// Categories Manager
const categoriesManager = createJsonManager<Category>("content/categories/_categories.json");

// Export Categories functions
export const getCategories = categoriesManager.getAll;
export const createCategory = categoriesManager.create;
export const updateCategory = categoriesManager.update;
export const deleteCategory = categoriesManager.remove;
