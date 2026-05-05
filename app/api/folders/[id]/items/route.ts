import type { NextRequest } from "next/server";
import { listItems } from "@/server/services/itemService";
import { idParamSchema } from "@/server/validators/common";
import { itemQuerySchema } from "@/server/validators/item";
import { withApi } from "@/server/next";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return withApi(request, async () => {
    const { id } = idParamSchema.parse(await params);
    const query = Object.fromEntries(request.nextUrl.searchParams.entries());
    const filters = itemQuerySchema.parse(query);
    return listItems(id, filters);
  });
}
