import { NextResponse } from "next/server";
import { getPrompts, createPrompt } from "@/lib/prompts";
import { jsonResponse, errorResponse, isProduction, devOnlyResponse } from "@/lib/api-helpers";

export async function GET() {
  try {
    return jsonResponse(getPrompts());
  } catch (error) {
    console.error("Error fetching prompts:", error);
    return errorResponse("Failed to fetch prompts");
  }
}

export async function POST(request: Request) {
  if (isProduction()) return devOnlyResponse();

  try {
    const { title, category, content } = await request.json();

    if (!title || !category || !content) {
      return errorResponse("Missing required fields", 400);
    }

    return jsonResponse(createPrompt({ title, category, content }), 201);
  } catch (error) {
    console.error("Error creating prompt:", error);
    return errorResponse("Failed to create prompt");
  }
}
