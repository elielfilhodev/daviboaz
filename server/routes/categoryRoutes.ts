import { Router } from "express";
import * as categoryController from "../controllers/categoryController";

export const categoryRoutes = Router();

categoryRoutes.put("/:id", categoryController.update);
categoryRoutes.delete("/:id", categoryController.remove);
