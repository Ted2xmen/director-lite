import { getPromptById, updatePrompt, deletePrompt } from "@/lib/prompts";
import {
  jsonResponse,
  errorResponse,
  notFoundResponse,
  isProduction,
  devOnlyResponse,
} from "@/lib/api-helpers";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const prompt = getPromptById(id);

    if (!prompt) return notFoundResponse("Prompt");
    return jsonResponse(prompt);
  } catch (error) {
    console.error("Error fetching prompt:", error);
    return errorResponse("Failed to fetch prompt");
  }
}

export async function PATCH(request: Request, { params }: RouteParams) {
  if (isProduction()) return devOnlyResponse();

  try {
    const { id } = await params;
    const updates = await request.json();
    const prompt = updatePrompt(id, updates);

    if (!prompt) return notFoundResponse("Prompt");
    return jsonResponse(prompt);
  } catch (error) {
    console.error("Error updating prompt:", error);
    return errorResponse("Failed to update prompt");
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  if (isProduction()) return devOnlyResponse();

  try {
    const { id } = await params;
    if (!deletePrompt(id)) return notFoundResponse("Prompt");
    return jsonResponse({ success: true });
  } catch (error) {
    console.error("Error deleting prompt:", error);
    return errorResponse("Failed to delete prompt");
  }
}
