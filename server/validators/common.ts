import { z } from "zod";

export const createdBySchema = z.enum(["ELIEL", "ADNA"]);
export const prioritySchema = z.enum(["LOW", "MEDIUM", "HIGH"]);

export const optionalText = z
  .string()
  .trim()
  .optional()
  .nullable()
  .transform((value) => (value ? value : null));

export const idParamSchema = z.object({
  id: z.string().min(1),
});

export const folderIdParamSchema = z.object({
  folderId: z.string().min(1),
});
