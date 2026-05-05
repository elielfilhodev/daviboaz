import type { Request, Response } from "express";
import { idParamSchema } from "../validators/common";
import { folderSchema, updateFolderSchema } from "../validators/folder";
import * as folderService from "../services/folderService";

export async function list(_req: Request, res: Response) {
  res.json(await folderService.listFolders());
}

export async function get(req: Request, res: Response) {
  const { id } = idParamSchema.parse(req.params);
  const folder = await folderService.getFolder(id);
  if (!folder) return res.status(404).json({ message: "Pasta não encontrada." });
  return res.json(folder);
}

export async function create(req: Request, res: Response) {
  const data = folderSchema.parse(req.body);
  res.status(201).json(await folderService.createFolder(data));
}

export async function update(req: Request, res: Response) {
  const { id } = idParamSchema.parse(req.params);
  const data = updateFolderSchema.parse(req.body);
  res.json(await folderService.updateFolder(id, data));
}

export async function remove(req: Request, res: Response) {
  const { id } = idParamSchema.parse(req.params);
  await folderService.deleteFolder(id);
  res.status(204).send();
}
