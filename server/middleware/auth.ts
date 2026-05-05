import type { NextFunction, Request, Response } from "express";

const publicPaths = new Set(["/api/auth/login", "/api/health"]);

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  if (publicPaths.has(req.path)) return next();

  const appPassword = process.env.APP_PASSWORD;
  if (!appPassword) {
    return res.status(500).json({ message: "APP_PASSWORD não configurada no servidor." });
  }

  const token = req.header("X-App-Token");
  if (token !== Buffer.from(appPassword).toString("base64")) {
    return res.status(401).json({ message: "Acesso não autorizado." });
  }

  return next();
}
