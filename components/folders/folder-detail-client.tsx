"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Edit3, Grid2X2, List, Search } from "lucide-react";
import { toast } from "sonner";
import { AppHeader } from "@/components/layout/app-header";
import { AuthGuard } from "@/components/layout/auth-guard";
import { CategoryForm } from "@/components/categories/category-form";
import { ItemCard } from "@/components/items/item-card";
import { ItemForm, type ItemPayload } from "@/components/items/item-form";
import { DeleteConfirm } from "@/components/shared/delete-confirm";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { api, type Category, type ChecklistItem, type Folder, type Priority } from "@/lib/api";

type FolderDetail = Folder & { categories: Category[] };
type StatusFilter = "all" | "pending" | "completed";
type ViewMode = "cards" | "list";
type SortMode = "createdAt" | "priority" | "name" | "status";

export function FolderDetailClient({ folderId }: { folderId: string }) {
  const [folder, setFolder] = useState<FolderDetail | null>(null);
  const [items, setItems] = useState<ChecklistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<StatusFilter>("all");
  const [priority, setPriority] = useState<Priority | "all">("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortMode>("createdAt");
  const [view, setView] = useState<ViewMode>("cards");

  async function loadFolder() {
    const data = await api<FolderDetail>(`/folders/${folderId}`);
    setFolder(data);
  }

  async function loadItems() {
    const data = await api<ChecklistItem[]>(`/folders/${folderId}/items`, {
      query: { status, priority, search, sort },
    });
    setItems(data);
  }

  async function refresh() {
    setLoading(true);
    try {
      await Promise.all([loadFolder(), loadItems()]);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível carregar a pasta.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, [folderId]);

  useEffect(() => {
    loadItems().catch((error) => toast.error(error instanceof Error ? error.message : "Não foi possível filtrar os itens."));
  }, [status, priority, search, sort]);

  async function createCategory(data: { name: string; description: string | null; order: number }) {
    await api<Category>(`/folders/${folderId}/categories`, { method: "POST", body: JSON.stringify(data) });
    toast.success("Categoria criada.");
    await loadFolder();
  }

  async function updateCategory(category: Category, data: { name: string; description: string | null; order: number }) {
    await api<Category>(`/categories/${category.id}`, { method: "PUT", body: JSON.stringify(data) });
    toast.success("Categoria atualizada.");
    await loadFolder();
  }

  async function deleteCategory(id: string) {
    await api(`/categories/${id}`, { method: "DELETE" });
    toast.success("Categoria excluída.");
    await refresh();
  }

  async function createItem(data: ItemPayload) {
    await api<ChecklistItem>("/items", { method: "POST", body: JSON.stringify(data) });
    toast.success("Item criado.");
    await refresh();
  }

  async function updateItem(item: ChecklistItem, data: ItemPayload) {
    await api<ChecklistItem>(`/items/${item.id}`, { method: "PUT", body: JSON.stringify(data) });
    toast.success("Item atualizado.");
    await refresh();
  }

  async function checkItem(item: ChecklistItem, completed: boolean) {
    await api<ChecklistItem>(`/items/${item.id}/check`, { method: "PATCH", body: JSON.stringify({ completed }) });
    toast.success(completed ? "Item marcado como concluído" : "Item voltou para pendente");
    await refresh();
  }

  async function updateQuantity(item: ChecklistItem, purchasedQuantity: number) {
    await api<ChecklistItem>(`/items/${item.id}`, { method: "PUT", body: JSON.stringify({ purchasedQuantity }) });
    await refresh();
  }

  async function deleteItem(id: string) {
    await api(`/items/${id}`, { method: "DELETE" });
    toast.success("Item excluído.");
    await refresh();
  }

  const groupedItems = useMemo(() => {
    const byCategory = new Map<string, ChecklistItem[]>();
    for (const item of items) {
      const bucket = byCategory.get(item.categoryId) ?? [];
      bucket.push(item);
      byCategory.set(item.categoryId, bucket);
    }
    return byCategory;
  }, [items]);

  return (
    <AuthGuard>
      <AppHeader progress={folder?.progress ?? 0} />
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/dashboard">Dashboard</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{folder?.name ?? "Pasta"}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {loading || !folder ? (
          <div className="space-y-4">
            <Skeleton className="h-32 rounded-xl" />
            <Skeleton className="h-96 rounded-xl" />
          </div>
        ) : (
          <>
            <section className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="space-y-3">
                <Button asChild variant="ghost" className="w-fit px-0 hover:bg-transparent">
                  <Link href="/dashboard">
                    <ArrowLeft />
                    Voltar
                  </Link>
                </Button>
                <div>
                  <Badge variant="gold" className="mb-3">
                    {folder.icon || "✨"} {folder.createdBy === "ELIEL" ? "Criado por Eliel" : "Criado por Adna"}
                  </Badge>
                  <h1 className="font-serif text-4xl font-semibold sm:text-5xl">{folder.name}</h1>
                  <p className="mt-2 max-w-2xl text-muted-foreground">{folder.description || "Detalhes organizados para a chegada do Davi Boaz."}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <CategoryForm onSubmit={createCategory} />
                <ItemForm folderId={folderId} categories={folder.categories} onSubmit={createItem} />
              </div>
            </section>

            <Card className="border-amber-200/80">
              <CardContent className="space-y-3 p-5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progresso da pasta</span>
                  <span className="font-medium">{folder.completedCount} de {folder.itemCount} itens</span>
                </div>
                <Progress value={folder.progress} className="h-3" />
              </CardContent>
            </Card>

            <section className="grid gap-4 lg:grid-cols-[280px_1fr]">
              <aside className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Categorias</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {folder.categories.length ? (
                      folder.categories.map((category) => (
                        <div key={category.id} className="rounded-lg border bg-card/70 p-3">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-medium">{category.name}</p>
                              <p className="text-xs text-muted-foreground">{category.completedCount}/{category.itemCount} concluídos</p>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" aria-label="Ações da categoria">
                                  <Edit3 />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <CategoryForm
                                  category={category}
                                  onSubmit={(data) => updateCategory(category, data)}
                                  trigger={<DropdownMenuItem onSelect={(event) => event.preventDefault()}>Editar</DropdownMenuItem>}
                                />
                                <DeleteConfirm title="Excluir categoria?" description="Os itens dessa categoria também serão removidos." onConfirm={() => deleteCategory(category.id)} />
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                          <Progress value={category.progress} className="mt-3" />
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">Crie uma categoria para começar a cadastrar itens.</p>
                    )}
                  </CardContent>
                </Card>
              </aside>

              <section className="space-y-4">
                <Card>
                  <CardContent className="space-y-4 p-4">
                    <div className="grid gap-3 md:grid-cols-[1fr_160px_160px_160px_auto]">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input className="pl-9" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar item por nome" />
                      </div>
                      <Select value={status} onValueChange={(value) => setStatus(value as StatusFilter)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Todos</SelectItem>
                          <SelectItem value="pending">Pendentes</SelectItem>
                          <SelectItem value="completed">Concluídos</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={priority} onValueChange={(value) => setPriority(value as Priority | "all")}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">Prioridades</SelectItem>
                          <SelectItem value="HIGH">Alta</SelectItem>
                          <SelectItem value="MEDIUM">Média</SelectItem>
                          <SelectItem value="LOW">Baixa</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={sort} onValueChange={(value) => setSort(value as SortMode)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="createdAt">Recentes</SelectItem>
                          <SelectItem value="priority">Prioridade</SelectItem>
                          <SelectItem value="name">Nome</SelectItem>
                          <SelectItem value="status">Status</SelectItem>
                        </SelectContent>
                      </Select>
                      <Tabs value={view} onValueChange={(value) => setView(value as ViewMode)} className="w-fit">
                        <TabsList>
                          <TabsTrigger value="cards" aria-label="Cards">
                            <Grid2X2 className="size-4" />
                          </TabsTrigger>
                          <TabsTrigger value="list" aria-label="Lista">
                            <List className="size-4" />
                          </TabsTrigger>
                        </TabsList>
                      </Tabs>
                    </div>
                  </CardContent>
                </Card>

                <Tabs value={status} onValueChange={(value) => setStatus(value as StatusFilter)}>
                  <TabsList>
                    <TabsTrigger value="all">Todos</TabsTrigger>
                    <TabsTrigger value="pending">Pendentes</TabsTrigger>
                    <TabsTrigger value="completed">Concluídos</TabsTrigger>
                  </TabsList>
                  <TabsContent value={status} className="space-y-5">
                    {items.length ? (
                      folder.categories.map((category) => {
                        const categoryItems = groupedItems.get(category.id) ?? [];
                        if (!categoryItems.length) return null;
                        const pending = categoryItems.filter((item) => !item.completed);
                        const completed = categoryItems.filter((item) => item.completed);
                        return (
                          <div key={category.id} className="space-y-3">
                            <div className="flex items-center gap-3">
                              <h3 className="font-serif text-2xl font-semibold">{category.name}</h3>
                              <Badge variant="secondary">{categoryItems.length} itens</Badge>
                            </div>
                            <div className={view === "cards" ? "grid gap-3 xl:grid-cols-2" : "space-y-2"}>
                              {[...pending, ...completed].map((item) => (
                                <ItemCard key={item.id} item={item} folderId={folderId} categories={folder.categories} compact={view === "list"} onCheck={checkItem} onQuantity={updateQuantity} onSubmitUpdate={updateItem} onDelete={deleteItem} />
                              ))}
                            </div>
                            <Separator />
                          </div>
                        );
                      })
                    ) : (
                      <EmptyState title="Tudo começa com o primeiro item do enxoval." description="Adicione uma categoria e registre os itens que vocês querem acompanhar." action={folder.categories.length ? "Novo item" : "Nova categoria"} onAction={() => undefined} />
                    )}
                  </TabsContent>
                </Tabs>
              </section>
            </section>

            <div className="fixed bottom-5 right-5 z-40">
              <ItemForm folderId={folderId} categories={folder.categories} onSubmit={createItem} />
            </div>
          </>
        )}
      </main>
    </AuthGuard>
  );
}
