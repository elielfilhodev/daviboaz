"use client";

import { FormEvent, useEffect, useState } from "react";
import { Save, ShoppingBag } from "lucide-react";
import { Field } from "@/components/shared/field";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import type { Category, ChecklistItem, CreatedBy, Priority } from "@/lib/api";

export type ItemPayload = {
  name: string;
  description: string | null;
  desiredQuantity: number;
  purchasedQuantity: number;
  completed: boolean;
  priority: Priority;
  createdBy: CreatedBy;
  notes: string | null;
  productLink: string | null;
  folderId: string;
  categoryId: string;
};

export function ItemForm({
  item,
  folderId,
  categories,
  trigger,
  onSubmit,
}: {
  item?: ChecklistItem;
  folderId: string;
  categories: Category[];
  trigger?: React.ReactNode;
  onSubmit: (data: ItemPayload) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(item?.name ?? "");
  const [description, setDescription] = useState(item?.description ?? "");
  const [desiredQuantity, setDesiredQuantity] = useState(item?.desiredQuantity ?? 1);
  const [purchasedQuantity, setPurchasedQuantity] = useState(item?.purchasedQuantity ?? 0);
  const [priority, setPriority] = useState<Priority>(item?.priority ?? "MEDIUM");
  const [createdBy, setCreatedBy] = useState<CreatedBy>(item?.createdBy ?? "ELIEL");
  const [notes, setNotes] = useState(item?.notes ?? "");
  const [productLink, setProductLink] = useState(item?.productLink ?? "");
  const [categoryId, setCategoryId] = useState(item?.categoryId ?? categories[0]?.id ?? "");

  useEffect(() => {
    if (!open) return;
    setName(item?.name ?? "");
    setDescription(item?.description ?? "");
    setDesiredQuantity(item?.desiredQuantity ?? 1);
    setPurchasedQuantity(item?.purchasedQuantity ?? 0);
    setPriority(item?.priority ?? "MEDIUM");
    setCreatedBy(item?.createdBy ?? "ELIEL");
    setNotes(item?.notes ?? "");
    setProductLink(item?.productLink ?? "");
    setCategoryId(item?.categoryId ?? categories[0]?.id ?? "");
  }, [categories, item, open]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    await onSubmit({
      name,
      description: description || null,
      desiredQuantity,
      purchasedQuantity,
      completed: item?.completed ?? false,
      priority,
      createdBy,
      notes: notes || null,
      productLink: productLink || null,
      folderId,
      categoryId,
    });
    setLoading(false);
    setOpen(false);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {trigger ?? (
          <Button disabled={!categories.length}>
            <ShoppingBag />
            Novo item
          </Button>
        )}
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>{item ? "Editar item" : "Novo item"}</SheetTitle>
          <SheetDescription>Registre quantidade, prioridade, observações e link do produto.</SheetDescription>
        </SheetHeader>
        {!categories.length ? (
          <Alert>
            <AlertTitle>Crie uma categoria primeiro</AlertTitle>
            <AlertDescription>Os itens precisam pertencer a uma categoria dentro da pasta.</AlertDescription>
          </Alert>
        ) : (
          <form className="flex flex-1 flex-col gap-4" onSubmit={handleSubmit}>
            <Field label="Nome do item">
              <Input value={name} onChange={(event) => setName(event.target.value)} placeholder="Body manga curta" required />
            </Field>
            <Field label="Descrição">
              <Textarea value={description ?? ""} onChange={(event) => setDescription(event.target.value)} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Categoria">
                <Select value={categoryId} onValueChange={setCategoryId}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Prioridade">
                <Select value={priority} onValueChange={(value) => setPriority(value as Priority)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HIGH">Alta</SelectItem>
                    <SelectItem value="MEDIUM">Média</SelectItem>
                    <SelectItem value="LOW">Baixa</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Desejada">
                <Input type="number" min={1} value={desiredQuantity} onChange={(event) => setDesiredQuantity(Number(event.target.value))} />
              </Field>
              <Field label="Comprada">
                <Input type="number" min={0} value={purchasedQuantity} onChange={(event) => setPurchasedQuantity(Number(event.target.value))} />
              </Field>
              <Field label="Criado por">
                <Select value={createdBy} onValueChange={(value) => setCreatedBy(value as CreatedBy)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ELIEL">Eliel</SelectItem>
                    <SelectItem value="ADNA">Adna</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <Field label="Link do produto">
              <Input type="url" value={productLink ?? ""} onChange={(event) => setProductLink(event.target.value)} placeholder="https://..." />
            </Field>
            <Field label="Observações">
              <Textarea value={notes ?? ""} onChange={(event) => setNotes(event.target.value)} />
            </Field>
            <SheetFooter className="mt-auto">
              <Button type="submit" disabled={loading}>
                <Save />
                {loading ? "Salvando..." : "Salvar item"}
              </Button>
            </SheetFooter>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}
