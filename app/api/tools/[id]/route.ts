import { getToolById, updateTool, deleteTool } from "@/lib/tools";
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
    const tool = getToolById(id);

    if (!tool) return notFoundResponse("Tool");
    return jsonResponse(tool);
  } catch (error) {
    console.error("Error fetching tool:", error);
    return errorResponse("Failed to fetch tool");
  }
}

export async function PATCH(request: Request, { params }: RouteParams) {
  if (isProduction()) return devOnlyResponse();

  try {
    const { id } = await params;
    const updates = await request.json();
    const tool = updateTool(id, updates);

    if (!tool) return notFoundResponse("Tool");
    return jsonResponse(tool);
  } catch (error) {
    console.error("Error updating tool:", error);
    return errorResponse("Failed to update tool");
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  if (isProduction()) return devOnlyResponse();

  try {
    const { id } = await params;
    if (!deleteTool(id)) return notFoundResponse("Tool");
    return jsonResponse({ success: true });
  } catch (error) {
    console.error("Error deleting tool:", error);
    return errorResponse("Failed to delete tool");
  }
}
