import { Router } from "express";
import { summary } from "../controllers/dashboardController";

export const dashboardRoutes = Router();

dashboardRoutes.get("/summary", summary);
