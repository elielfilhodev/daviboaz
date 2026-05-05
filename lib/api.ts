import { getAuthToken } from "@/lib/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api";

type RequestOptions = RequestInit & {
  query?: Record<string, string | number | boolean | undefined>;
};

function buildUrl(path: string, query?: RequestOptions["query"]) {
  const base = typeof window === "undefined" ? "http://localhost:3000" : window.location.origin;
  const url = new URL(`${API_URL}${path}`, base);
  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  });
  return url.toString();
}

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const token = getAuthToken();
  const response = await fetch(buildUrl(path, options.query), {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { "X-App-Token": token } : {}),
      ...options.headers,
    },
  });

  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.message ?? "Não foi possível concluir a solicitação.");
  }
  return payload as T;
}

export type CreatedBy = "ELIEL" | "ADNA";
export type Priority = "LOW" | "MEDIUM" | "HIGH";

export type Folder = {
  id: string;
  name: string;
  description?: string | null;
  icon?: string | null;
  createdBy: CreatedBy;
  createdAt: string;
  updatedAt: string;
  itemCount: number;
  completedCount: number;
  progress: number;
};

export type Category = {
  id: string;
  name: string;
  description?: string | null;
  order: number;
  folderId: string;
  createdAt: string;
  updatedAt: string;
  itemCount: number;
  completedCount: number;
  progress: number;
};

export type ChecklistItem = {
  id: string;
  name: string;
  description?: string | null;
  desiredQuantity: number;
  purchasedQuantity: number;
  completed: boolean;
  priority: Priority;
  createdBy: CreatedBy;
  notes?: string | null;
  productLink?: string | null;
  folderId: string;
  categoryId: string;
  createdAt: string;
  updatedAt: string;
  category?: Category;
};

export type DashboardSummary = {
  totalItems: number;
  completedItems: number;
  pendingItems: number;
  progress: number;
  folders: Folder[];
};
