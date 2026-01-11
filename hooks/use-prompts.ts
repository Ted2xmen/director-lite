"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Prompt } from "@/types";

export function usePrompts() {
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Prevent double fetch in StrictMode
  const fetchedRef = useRef(false);

  const fetchPrompts = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/prompts");
      if (!response.ok) throw new Error("Failed to fetch prompts");

      const data = await response.json();
      setPrompts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
      console.error("Error fetching prompts:", err);
    } finally {
      setIsLoading(false);
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (fetchedRef.current) return;
    fetchedRef.current = true;
    fetchPrompts();
  }, [fetchPrompts]);

  const addPrompt = useCallback(
    async (prompt: { title: string; content: string; category: string }): Promise<Prompt> => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/prompts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(prompt),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || "Failed to create prompt");
        }

        const newPrompt = await response.json();
        setPrompts((prev) => [newPrompt, ...prev]);
        return newPrompt;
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

  const updatePrompt = useCallback(
    async (id: string, updates: Partial<Omit<Prompt, "id">>): Promise<Prompt> => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/prompts/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updates),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || "Failed to update prompt");
        }

        const updatedPrompt = await response.json();
        setPrompts((prev) => prev.map((p) => (p.id === id ? updatedPrompt : p)));
        return updatedPrompt;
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

  const deletePrompt = useCallback(async (id: string): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/prompts/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to delete prompt");
      }

      setPrompts((prev) => prev.filter((p) => p.id !== id));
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
    await fetchPrompts();
  }, [fetchPrompts]);

  return {
    prompts,
    isLoaded,
    isLoading,
    error,
    addPrompt,
    updatePrompt,
    deletePrompt,
    refetch,
  };
}
