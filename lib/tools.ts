import { createContentManager, createJsonManager } from "./content";
import { Tool, Category } from "@/types";

// Tools Manager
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

// Categories Manager
const categoriesManager = createJsonManager<Category>("content/categories/_categories.json");

// Export Tools functions
export const getTools = toolsManager.getAll;
export const getToolById = toolsManager.getById;
export const createTool = (tool: Omit<Tool, "id">) => toolsManager.create(tool);
export const updateTool = toolsManager.update;
export const deleteTool = toolsManager.remove;

// Export Categories functions
export const getCategories = categoriesManager.getAll;
export const createCategory = categoriesManager.create;
export const updateCategory = categoriesManager.update;
export const deleteCategory = categoriesManager.remove;
