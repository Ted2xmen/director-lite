"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Tool, Category } from "@/types";

export function useTools() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Prevent double fetch in StrictMode
  const fetchedRef = useRef(false);

  const fetchTools = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/tools");
      if (!response.ok) throw new Error("Failed to fetch tools");

      const data = await response.json();
      setTools(data.tools || []);
      setCategories(data.categories || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      console.error("Error fetching tools:", err);
    } finally {
      setIsLoading(false);
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    fetchTools();
  }, [fetchTools]);

  const addTool = useCallback(async (tool: Omit<Tool, "id">): Promise<Tool> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/tools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tool),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to create tool");
      }

      const newTool = await response.json();
      setTools((prev) => [...prev, newTool]);
      return newTool;
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred";
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateTool = useCallback(
    async (id: string, updates: Partial<Omit<Tool, "id">>): Promise<Tool> => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/tools/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || "Failed to update tool");
        }

        const updatedTool = await response.json();
        setTools((prev) => prev.map((t) => (t.id === id ? updatedTool : t)));
        return updatedTool;
      } catch (err) {
        const message = err instanceof Error ? err.message : "An error occurred";
        setError(message);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const deleteTool = useCallback(async (id: string): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/tools/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to delete tool");
      }

      setTools((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : "An error occurred";
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refetch = useCallback(async () => {
    fetchedRef.current = false;
    await fetchTools();
  }, [fetchTools]);

  return {
    tools,
    categories,
    isLoaded,
    isLoading,
    error,
    addTool,
    updateTool,
    deleteTool,
    refetch,
  };
}
