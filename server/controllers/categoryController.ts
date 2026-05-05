import type { Request, Response } from "express";
import { folderIdParamSchema, idParamSchema } from "../validators/common";
import { categorySchema, updateCategorySchema } from "../validators/category";
import * as categoryService from "../services/categoryService";

export async function list(req: Request, res: Response) {
  const { folderId } = folderIdParamSchema.parse(req.params);
  res.json(await categoryService.listCategories(folderId));
}

export async function create(req: Request, res: Response) {
  const { folderId } = folderIdParamSchema.parse(req.params);
  const data = categorySchema.parse(req.body);
  res.status(201).json(await categoryService.createCategory(folderId, data));
}

export async function update(req: Request, res: Response) {
  const { id } = idParamSchema.parse(req.params);
  const data = updateCategorySchema.parse(req.body);
  res.json(await categoryService.updateCategory(id, data));
}

export async function remove(req: Request, res: Response) {
  const { id } = idParamSchema.parse(req.params);
  await categoryService.deleteCategory(id);
  res.status(204).send();
}
