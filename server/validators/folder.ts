import { z } from "zod";
import { createdBySchema, optionalText } from "./common";

export const folderSchema = z.object({
  name: z.string().trim().min(2, "Informe o nome da pasta."),
  description: optionalText,
  icon: optionalText,
  createdBy: createdBySchema,
});

export const updateFolderSchema = folderSchema.partial().extend({
  name: z.string().trim().min(2, "Informe o nome da pasta.").optional(),
});
