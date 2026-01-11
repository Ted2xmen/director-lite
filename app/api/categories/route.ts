import { getCategories, createCategory } from "@/lib/tools";
import { jsonResponse, errorResponse, isProduction, devOnlyResponse } from "@/lib/api-helpers";

export async function GET() {
  try {
    return jsonResponse(getCategories());
  } catch (error) {
    console.error("Error fetching categories:", error);
    return errorResponse("Failed to fetch categories");
  }
}

export async function POST(request: Request) {
  if (isProduction()) return devOnlyResponse();

  try {
    const { id, name, description } = await request.json();

    if (!id || !name) {
      return errorResponse("Missing required fields: id, name", 400);
    }

    return jsonResponse(createCategory({ id, name, description }), 201);
  } catch (error) {
    console.error("Error creating category:", error);
    return errorResponse("Failed to create category");
  }
}
