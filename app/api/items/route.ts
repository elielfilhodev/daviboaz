import { NextResponse, type NextRequest } from "next/server";
import { createItem } from "@/server/services/itemService";
import { itemSchema } from "@/server/validators/item";
import { withApi } from "@/server/next";

export async function POST(request: NextRequest) {
  return withApi(request, async () => {
    const data = itemSchema.parse(await request.json());
    const item = await createItem(data);
    return NextResponse.json(item, { status: 201 });
  });
}
