import { ReactNode } from "react";

interface SwissGridProps {
  children: ReactNode;
  className?: string;
  columns?: number;
}

export function SwissGrid({ children, className = "", columns }: SwissGridProps) {
  // Responsive grid: 1 column on mobile, 2 on tablet, specified columns on desktop
  const gridCols = columns || 3;
  
  // Map columns to Tailwind classes
  const gridColsClass = {
    1: "lg:grid-cols-1",
    2: "lg:grid-cols-2",
    3: "lg:grid-cols-3",
    4: "lg:grid-cols-4",
  }[gridCols] || "lg:grid-cols-3";
  
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 ${gridColsClass} gap-4 md:gap-6 ${className}`}
    >
      {children}
    </div>
  );
}

interface SwissGridItemProps {
  children: ReactNode;
  className?: string;
}

export function SwissGridItem({ children, className = "" }: SwissGridItemProps) {
  return (
    <div className={`bg-foreground/[0.02] border border-foreground/10 rounded-xl p-4 md:p-6 relative overflow-hidden transition-all duration-300 hover:bg-foreground/[0.04] hover:border-foreground/15 ${className}`}>
      {children}
    </div>
  );
}
