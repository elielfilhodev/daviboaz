import type { Request, Response } from "express";
import { folderIdParamSchema, idParamSchema } from "../validators/common";
import { checkItemSchema, itemQuerySchema, itemSchema, updateItemSchema } from "../validators/item";
import * as itemService from "../services/itemService";

export async function list(req: Request, res: Response) {
  const { folderId } = folderIdParamSchema.parse(req.params);
  const filters = itemQuerySchema.parse(req.query);
  res.json(await itemService.listItems(folderId, filters));
}

export async function create(req: Request, res: Response) {
  const data = itemSchema.parse(req.body);
  res.status(201).json(await itemService.createItem(data));
}

export async function update(req: Request, res: Response) {
  const { id } = idParamSchema.parse(req.params);
  const data = updateItemSchema.parse(req.body);
  res.json(await itemService.updateItem(id, data));
}

export async function check(req: Request, res: Response) {
  const { id } = idParamSchema.parse(req.params);
  const { completed } = checkItemSchema.parse(req.body);
  res.json(await itemService.checkItem(id, completed));
}

export async function remove(req: Request, res: Response) {
  const { id } = idParamSchema.parse(req.params);
  await itemService.deleteItem(id);
  res.status(204).send();
}
