import { Router } from "express";
import * as folderController from "../controllers/folderController";
import * as categoryController from "../controllers/categoryController";
import * as itemController from "../controllers/itemController";

export const folderRoutes = Router();

folderRoutes.get("/", folderController.list);
folderRoutes.post("/", folderController.create);
folderRoutes.get("/:id", folderController.get);
folderRoutes.put("/:id", folderController.update);
folderRoutes.delete("/:id", folderController.remove);
folderRoutes.get("/:folderId/categories", categoryController.list);
folderRoutes.post("/:folderId/categories", categoryController.create);
folderRoutes.get("/:folderId/items", itemController.list);
