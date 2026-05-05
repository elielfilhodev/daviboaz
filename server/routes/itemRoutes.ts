import { Router } from "express";
import * as itemController from "../controllers/itemController";

export const itemRoutes = Router();

itemRoutes.post("/", itemController.create);
itemRoutes.put("/:id", itemController.update);
itemRoutes.patch("/:id/check", itemController.check);
itemRoutes.delete("/:id", itemController.remove);
