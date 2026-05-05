import { z } from "zod";
import { optionalText } from "./common";

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Informe o nome da categoria."),
  description: optionalText,
  order: z.coerce.number().int().min(0).default(0),
});

export const updateCategorySchema = categorySchema.partial().extend({
  name: z.string().trim().min(2, "Informe o nome da categoria.").optional(),
});
