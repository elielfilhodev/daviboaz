import type { NextRequest } from "next/server";
import { getDashboardSummary } from "@/server/services/dashboardService";
import { withApi } from "@/server/next";

export function GET(request: NextRequest) {
  return withApi(request, () => getDashboardSummary());
}
