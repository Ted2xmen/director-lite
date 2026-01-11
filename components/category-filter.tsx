"use client";

interface Category {
  id: string;
  name: string;
}

interface CategoryFilterProps {
  categories: Category[];
  counts: Record<string, number>;
  selected: string;
  onChange: (categoryId: string) => void;
}

export function CategoryFilter({ categories, counts, selected, onChange }: CategoryFilterProps) {
  const categoriesWithItems = categories.filter((cat) => (counts[cat.id] || 0) > 0);

  // Always render the container with fixed height to prevent layout shift
  return (
    <div className="h-12 mb-6">
      {categoriesWithItems.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => onChange("all")}
            className={`px-3 py-1.5 text-xs uppercase tracking-wide rounded-lg transition-colors ${
              selected === "all"
                ? "bg-foreground text-background"
                : "bg-foreground/5 text-foreground/60 hover:text-foreground"
            }`}
          >
            All
          </button>
          {categoriesWithItems.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onChange(cat.id)}
              className={`px-3 py-1.5 text-xs uppercase tracking-wide rounded-lg transition-colors ${
                selected === cat.id
                  ? "bg-foreground text-background"
                  : "bg-foreground/5 text-foreground/60 hover:text-foreground"
              }`}
            >
              {cat.name} ({counts[cat.id] || 0})
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
