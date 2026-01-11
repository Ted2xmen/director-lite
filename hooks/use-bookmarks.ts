"use client";

import { useState, useEffect } from "react";

const STORAGE_KEY = "directory-lite-bookmarks";

export function useBookmarks() {
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const ids = JSON.parse(stored) as string[];
        setBookmarkedIds(ids);
      }
    } catch (error) {
      console.error("Error loading bookmarks:", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const toggleBookmark = (toolId: string) => {
    if (typeof window === "undefined") return;

    setBookmarkedIds((prev) => {
      const isBookmarked = prev.includes(toolId);
      const newIds = isBookmarked
        ? prev.filter((id) => id !== toolId)
        : [...prev, toolId];

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newIds));
      } catch (error) {
        console.error("Error saving bookmarks:", error);
      }

      return newIds;
    });
  };

  const isBookmarked = (toolId: string) => {
    return bookmarkedIds.includes(toolId);
  };

  const clearBookmarks = () => {
    if (typeof window === "undefined") return;
    
    try {
      localStorage.removeItem(STORAGE_KEY);
      setBookmarkedIds([]);
    } catch (error) {
      console.error("Error clearing bookmarks:", error);
    }
  };

  return {
    bookmarkedIds,
    toggleBookmark,
    isBookmarked,
    clearBookmarks,
    isLoaded,
  };
}

