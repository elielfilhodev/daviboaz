import type { NextRequest } from "next/server";
import { checkItem } from "@/server/services/itemService";
import { idParamSchema } from "@/server/validators/common";
import { checkItemSchema } from "@/server/validators/item";
import { withApi } from "@/server/next";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withApi(request, async () => {
    const { id } = idParamSchema.parse(await params);
    const { completed } = checkItemSchema.parse(await request.json());
    return checkItem(id, completed);
  });
}
