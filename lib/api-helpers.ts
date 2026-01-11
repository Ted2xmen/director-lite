import { NextResponse } from "next/server";

export function jsonResponse<T>(data: T, status = 200) {
  return NextResponse.json(data, { status });
}

export function errorResponse(message: string, status = 500) {
  return NextResponse.json({ error: message }, { status });
}

export function notFoundResponse(resource = "Resource") {
  return errorResponse(`${resource} not found`, 404);
}

export function devOnlyResponse() {
  return errorResponse(
    "This action is only available in development mode. Please modify files directly in the repository.",
    403
  );
}

export function isProduction() {
  return process.env.NODE_ENV === "production";
}

export async function parseBody<T>(request: Request): Promise<T> {
  return request.json() as Promise<T>;
}

// Middleware wrapper for dev-only routes
export function withDevOnly(
  handler: (request: Request, context: unknown) => Promise<NextResponse>
) {
  return async (request: Request, context: unknown) => {
    if (isProduction()) {
      return devOnlyResponse();
    }
    return handler(request, context);
  };
}
