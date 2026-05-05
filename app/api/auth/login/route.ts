import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { jsonError } from "@/server/next";

const loginSchema = z.object({
  password: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const { password } = loginSchema.parse(await request.json());
    const appPassword = process.env.APP_PASSWORD;

    if (!appPassword) {
      return NextResponse.json({ message: "APP_PASSWORD não configurada no servidor." }, { status: 500 });
    }

    if (password !== appPassword) {
      return NextResponse.json({ message: "Senha incorreta." }, { status: 401 });
    }

    return NextResponse.json({ token: Buffer.from(appPassword).toString("base64") });
  } catch (error) {
    return jsonError(error);
  }
}
