import { z } from "zod";
import { createdBySchema, optionalText, prioritySchema } from "./common";

export const itemSchema = z.object({
  name: z.string().trim().min(2, "Informe o nome do item."),
  description: optionalText,
  desiredQuantity: z.coerce.number().int().min(1).default(1),
  purchasedQuantity: z.coerce.number().int().min(0).default(0),
  completed: z.boolean().default(false),
  priority: prioritySchema.default("MEDIUM"),
  createdBy: createdBySchema,
  notes: optionalText,
  productLink: z.string().url("Informe um link válido.").optional().nullable().or(z.literal("").transform(() => null)),
  folderId: z.string().min(1),
  categoryId: z.string().min(1),
});

export const updateItemSchema = itemSchema.partial().extend({
  name: z.string().trim().min(2, "Informe o nome do item.").optional(),
});

export const checkItemSchema = z.object({
  completed: z.boolean(),
});

export const itemQuerySchema = z.object({
  status: z.enum(["all", "pending", "completed"]).optional().default("all"),
  priority: z.enum(["all", "LOW", "MEDIUM", "HIGH"]).optional().default("all"),
  search: z.string().trim().optional().default(""),
  sort: z.enum(["priority", "name", "status", "createdAt"]).optional().default("createdAt"),
});
