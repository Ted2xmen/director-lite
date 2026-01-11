import fs from "fs";
import path from "path";

// ============================================
// Types
// ============================================

export interface ContentItem {
  id: string;
}

export interface FrontMatterField {
  key: string;
  type: "string" | "array" | "boolean";
  default?: unknown;
}

export interface ContentConfig<T extends ContentItem> {
  directory: string;
  frontMatterFields: FrontMatterField[];
  transform: (id: string, frontMatter: Record<string, unknown>, body: string, stats: fs.Stats) => T;
  serialize: (item: Partial<T>) => { frontMatter: Record<string, unknown>; body: string };
  slugField: keyof T;
}

// ============================================
// Frontmatter Parser
// ============================================

export function parseFrontMatter(
  content: string,
  fields: FrontMatterField[]
): { data: Record<string, unknown>; content: string } {
  const frontMatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(frontMatterRegex);

  // Build default data from fields
  const data: Record<string, unknown> = {};
  fields.forEach((field) => {
    data[field.key] = field.default ?? (field.type === "array" ? [] : "");
  });

  if (!match) {
    return { data, content: content.trim() };
  }

  const frontMatterStr = match[1];
  const body = match[2].trim();

  let currentKey = "";
  let inArray = false;
  let arrayValues: string[] = [];

  frontMatterStr.split("\n").forEach((line) => {
    // Array item
    if (line.trim().startsWith("- ") && inArray) {
      arrayValues.push(line.trim().substring(2).trim());
      return;
    }

    // If we were in an array, save it
    if (inArray && currentKey) {
      data[currentKey] = arrayValues;
      inArray = false;
      arrayValues = [];
    }

    // Key-value pair
    const colonIndex = line.indexOf(":");
    if (colonIndex > 0) {
      const key = line.substring(0, colonIndex).trim();
      const value = line.substring(colonIndex + 1).trim();

      const fieldConfig = fields.find((f) => f.key === key);
      currentKey = key;

      if (fieldConfig?.type === "array" && value === "") {
        inArray = true;
        arrayValues = [];
      } else if (fieldConfig?.type === "array" && value) {
        // Inline array: [a, b, c]
        const inlineMatch = value.match(/^\[(.*)\]$/);
        if (inlineMatch) {
          data[key] = inlineMatch[1].split(",").map((t) => t.trim());
        }
      } else if (fieldConfig?.type === "boolean") {
        data[key] = value === "true";
      } else {
        data[key] = value;
      }
    }
  });

  // Handle trailing array
  if (inArray && currentKey) {
    data[currentKey] = arrayValues;
  }

  return { data, content: body };
}

// ============================================
// Utilities
// ============================================

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

function serializeFrontMatter(data: Record<string, unknown>): string {
  const lines: string[] = ["---"];

  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (Array.isArray(value) && value.length > 0) {
      lines.push(`${key}:`);
      value.forEach((item) => lines.push(`  - ${item}`));
    } else if (typeof value === "boolean") {
      lines.push(`${key}: ${value}`);
    } else if (value !== "") {
      lines.push(`${key}: ${value}`);
    }
  });

  lines.push("---");
  return lines.join("\n");
}

// ============================================
// Generic CRUD Factory
// ============================================

export function createContentManager<T extends ContentItem>(config: ContentConfig<T>) {
  const { directory, frontMatterFields, transform, serialize, slugField } = config;
  const contentDir = path.join(process.cwd(), directory);

  function ensureDir() {
    if (!fs.existsSync(contentDir)) {
      fs.mkdirSync(contentDir, { recursive: true });
    }
  }

  function getAll(): T[] {
    ensureDir();
    const files = fs.readdirSync(contentDir).filter((f) => f.endsWith(".md"));

    return files.map((filename) => {
      const filePath = path.join(contentDir, filename);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const stats = fs.statSync(filePath);
      const { data, content } = parseFrontMatter(fileContent, frontMatterFields);

      return transform(filename.replace(".md", ""), data, content, stats);
    });
  }

  function getById(id: string): T | null {
    const filePath = path.join(contentDir, `${id}.md`);

    if (!fs.existsSync(filePath)) {
      return null;
    }

    const fileContent = fs.readFileSync(filePath, "utf-8");
    const stats = fs.statSync(filePath);
    const { data, content } = parseFrontMatter(fileContent, frontMatterFields);

    return transform(id, data, content, stats);
  }

  function create(item: Omit<T, "id">): T {
    ensureDir();

    const slugValue = String(item[slugField as keyof typeof item] || "untitled");
    const slug = slugify(slugValue);
    let filename = `${slug}.md`;
    let counter = 1;

    while (fs.existsSync(path.join(contentDir, filename))) {
      filename = `${slug}-${counter}.md`;
      counter++;
    }

    const { frontMatter, body } = serialize(item as Partial<T>);
    const fileContent = `${serializeFrontMatter(frontMatter)}\n\n${body}\n`;

    const filePath = path.join(contentDir, filename);
    fs.writeFileSync(filePath, fileContent, "utf-8");

    const stats = fs.statSync(filePath);
    const { data, content } = parseFrontMatter(fileContent, frontMatterFields);

    return transform(filename.replace(".md", ""), data, content, stats);
  }

  function update(id: string, updates: Partial<Omit<T, "id">>): T | null {
    const existing = getById(id);
    if (!existing) return null;

    const merged = { ...existing, ...updates };
    const { frontMatter, body } = serialize(merged as Partial<T>);
    const fileContent = `${serializeFrontMatter(frontMatter)}\n\n${body}\n`;

    const filePath = path.join(contentDir, `${id}.md`);
    fs.writeFileSync(filePath, fileContent, "utf-8");

    const stats = fs.statSync(filePath);
    const { data, content } = parseFrontMatter(fileContent, frontMatterFields);

    return transform(id, data, content, stats);
  }

  function remove(id: string): boolean {
    const filePath = path.join(contentDir, `${id}.md`);

    if (!fs.existsSync(filePath)) {
      return false;
    }

    fs.unlinkSync(filePath);
    return true;
  }

  return {
    getAll,
    getById,
    create,
    update,
    remove,
  };
}

// ============================================
// JSON Manager (for categories)
// ============================================

export function createJsonManager<T extends { id: string }>(filePath: string) {
  const fullPath = path.join(process.cwd(), filePath);

  function ensureFile() {
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(fullPath)) {
      fs.writeFileSync(fullPath, "[]", "utf-8");
    }
  }

  function getAll(): T[] {
    ensureFile();
    try {
      const content = fs.readFileSync(fullPath, "utf-8");
      return JSON.parse(content) as T[];
    } catch {
      return [];
    }
  }

  function create(item: T): T {
    const items = getAll();
    if (items.find((i) => i.id === item.id)) {
      throw new Error("Item already exists");
    }
    items.push(item);
    fs.writeFileSync(fullPath, JSON.stringify(items, null, 2), "utf-8");
    return item;
  }

  function update(id: string, updates: Partial<Omit<T, "id">>): T | null {
    const items = getAll();
    const index = items.findIndex((i) => i.id === id);
    if (index === -1) return null;

    items[index] = { ...items[index], ...updates };
    fs.writeFileSync(fullPath, JSON.stringify(items, null, 2), "utf-8");
    return items[index];
  }

  function remove(id: string): boolean {
    const items = getAll();
    const filtered = items.filter((i) => i.id !== id);
    if (filtered.length === items.length) return false;

    fs.writeFileSync(fullPath, JSON.stringify(filtered, null, 2), "utf-8");
    return true;
  }

  return { getAll, create, update, remove };
}
