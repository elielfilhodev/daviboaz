import { NextResponse, type NextRequest } from "next/server";
import { ZodError } from "zod";

const publicPaths = new Set(["/api/auth/login", "/api/health"]);

export function jsonError(error: unknown) {
  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        message: "Dados inválidos.",
        issues: error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  if (error instanceof Error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Erro interno inesperado." }, { status: 500 });
}

export function unauthorized(message = "Acesso não autorizado.") {
  return NextResponse.json({ message }, { status: 401 });
}

export function validateAuth(request: NextRequest) {
  if (publicPaths.has(request.nextUrl.pathname)) return null;

  const appPassword = process.env.APP_PASSWORD;
  if (!appPassword) {
    return NextResponse.json({ message: "APP_PASSWORD não configurada no servidor." }, { status: 500 });
  }

  const token = request.headers.get("X-App-Token");
  if (token !== Buffer.from(appPassword).toString("base64")) {
    return unauthorized();
  }

  return null;
}

export async function withApi<T>(request: NextRequest, handler: () => Promise<T | NextResponse> | T | NextResponse) {
  const authError = validateAuth(request);
  if (authError) return authError;

  try {
    const result = await handler();
    if (result instanceof NextResponse) return result;
    return NextResponse.json(result);
  } catch (error) {
    return jsonError(error);
  }
}
