import "dotenv/config";
import cors from "cors";
import express from "express";
import { authMiddleware } from "./middleware/auth";
import { errorMiddleware } from "./middleware/error";
import { authRoutes } from "./routes/authRoutes";
import { categoryRoutes } from "./routes/categoryRoutes";
import { dashboardRoutes } from "./routes/dashboardRoutes";
import { folderRoutes } from "./routes/folderRoutes";
import { itemRoutes } from "./routes/itemRoutes";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? "http://localhost:3000",
    credentials: true,
  }),
);
app.use(express.json());
app.use(authMiddleware);

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/folders", folderRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use(errorMiddleware);

app.listen(port, () => {
  console.log(`API Enxoval Davi Boaz rodando em http://localhost:${port}`);
});
