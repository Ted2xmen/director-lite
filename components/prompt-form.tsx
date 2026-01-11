"use client";

import { useState, useEffect } from "react";
import { Prompt, DEFAULT_PROMPT_CATEGORIES } from "@/types";
import { Modal, FormField, Input, Textarea, Select, Button } from "./ui";

interface PromptFormProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { title: string; content: string; category: string }) => void;
  editingPrompt?: Prompt | null;
}

export function PromptForm({
  isOpen,
  onClose,
  onSave,
  editingPrompt,
}: PromptFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState(DEFAULT_PROMPT_CATEGORIES[0].id);

  useEffect(() => {
    if (editingPrompt) {
      setTitle(editingPrompt.title);
      setContent(editingPrompt.content);
      setCategory(editingPrompt.category);
    } else {
      setTitle("");
      setContent("");
      setCategory(DEFAULT_PROMPT_CATEGORIES[0].id);
    }
  }, [editingPrompt, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    onSave({ title: title.trim(), content: content.trim(), category });
    setTitle("");
    setContent("");
    setCategory(DEFAULT_PROMPT_CATEGORIES[0].id);
    onClose();
  };

  const categoryOptions = DEFAULT_PROMPT_CATEGORIES.map((cat) => ({
    value: cat.id,
    label: cat.name,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingPrompt ? "Edit Prompt" : "New Prompt"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Title">
          <Input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter prompt title..."
            autoFocus
          />
        </FormField>

        <FormField label="Category">
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={categoryOptions}
          />
        </FormField>

        <FormField label="Prompt Content">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter your prompt text..."
            rows={6}
            className="font-mono"
          />
        </FormField>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={!title.trim() || !content.trim()}>
            {editingPrompt ? "Update" : "Save"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
