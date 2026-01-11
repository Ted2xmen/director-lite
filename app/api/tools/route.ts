import { getTools, getCategories, createTool } from "@/lib/tools";
import { jsonResponse, errorResponse, isProduction, devOnlyResponse } from "@/lib/api-helpers";

export async function GET() {
  try {
    return jsonResponse({
      tools: getTools(),
      categories: getCategories(),
    });
  } catch (error) {
    console.error("Error fetching tools:", error);
    return errorResponse("Failed to fetch tools");
  }
}

export async function POST(request: Request) {
  if (isProduction()) return devOnlyResponse();

  try {
    const { name, description, url, category, tags } = await request.json();

    if (!name || !url || !category) {
      return errorResponse("Missing required fields: name, url, category", 400);
    }

    return jsonResponse(createTool({ name, description, url, category, tags }), 201);
  } catch (error) {
    console.error("Error creating tool:", error);
    return errorResponse("Failed to create tool");
  }
}
