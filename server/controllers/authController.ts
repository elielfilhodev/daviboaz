import type { Request, Response } from "express";
import { z } from "zod";

const loginSchema = z.object({
  password: z.string().min(1),
});

export function login(req: Request, res: Response) {
  const { password } = loginSchema.parse(req.body);
  const appPassword = process.env.APP_PASSWORD;

  if (!appPassword) {
    return res.status(500).json({ message: "APP_PASSWORD não configurada no servidor." });
  }

  if (password !== appPassword) {
    return res.status(401).json({ message: "Senha incorreta." });
  }

  return res.json({ token: Buffer.from(appPassword).toString("base64") });
}
