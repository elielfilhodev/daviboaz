"use client";

import { Edit3, ExternalLink, Minus, Plus } from "lucide-react";
import { DeleteConfirm } from "@/components/shared/delete-confirm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ItemForm, type ItemPayload } from "@/components/items/item-form";
import type { Category, ChecklistItem, Priority } from "@/lib/api";

const priorityLabel: Record<Priority, string> = {
  HIGH: "Alta",
  MEDIUM: "Média",
  LOW: "Baixa",
};

const priorityClass: Record<Priority, string> = {
  HIGH: "border-red-200 bg-red-50 text-red-700",
  MEDIUM: "border-amber-200 bg-amber-100 text-amber-800",
  LOW: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

type ItemCardProps = {
  item: ChecklistItem;
  folderId: string;
  categories: Category[];
  compact?: boolean;
  onCheck: (item: ChecklistItem, checked: boolean) => void;
  onQuantity: (item: ChecklistItem, purchasedQuantity: number) => void;
  onSubmitUpdate: (item: ChecklistItem, data: ItemPayload) => Promise<void>;
  onDelete: (id: string) => void;
};

export function ItemCard({ item, folderId, categories, compact, onCheck, onQuantity, onSubmitUpdate, onDelete }: ItemCardProps) {
  return (
    <Card className={item.completed ? "opacity-70" : ""}>
      <CardContent className={compact ? "p-4" : "p-5"}>
        <div className="flex gap-3">
          <Checkbox checked={item.completed} onCheckedChange={(checked) => onCheck(item, checked === true)} className="mt-1" />
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h4 className={`font-medium ${item.completed ? "line-through" : ""}`}>{item.name}</h4>
                <p className="text-sm text-muted-foreground">{item.description || item.category?.name || "Item do checklist"}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className={priorityClass[item.priority]} variant="outline">
                  {priorityLabel[item.priority]}
                </Badge>
                <Badge variant="secondary">{item.createdBy === "ELIEL" ? "Eliel" : "Adna"}</Badge>
              </div>
            </div>

            {!compact && (item.notes || item.productLink) ? (
              <div className="rounded-lg bg-secondary/50 p-3 text-sm text-muted-foreground">
                {item.notes ? <p>{item.notes}</p> : null}
                {item.productLink ? (
                  <a className="mt-1 inline-flex items-center gap-1 text-primary hover:underline" href={item.productLink} target="_blank" rel="noreferrer">
                    Ver produto <ExternalLink className="size-3" />
                  </a>
                ) : null}
              </div>
            ) : null}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={() => onQuantity(item, Math.max(0, item.purchasedQuantity - 1))} aria-label="Diminuir quantidade">
                  <Minus />
                </Button>
                <span className="min-w-24 rounded-full bg-secondary px-3 py-2 text-center text-sm font-medium">
                  {item.purchasedQuantity}/{item.desiredQuantity}
                </span>
                <Button variant="outline" size="icon" onClick={() => onQuantity(item, item.purchasedQuantity + 1)} aria-label="Aumentar quantidade">
                  <Plus />
                </Button>
              </div>
              <div className="flex items-center gap-1 self-end sm:self-auto">
                <ItemForm
                  item={item}
                  folderId={folderId}
                  categories={categories}
                  onSubmit={(data) => onSubmitUpdate(item, data)}
                  trigger={
                    <Button variant="ghost" size="icon" aria-label="Editar item">
                      <Edit3 />
                    </Button>
                  }
                />
                <DeleteConfirm title="Excluir item?" description="Este item será removido do checklist." onConfirm={() => onDelete(item.id)} />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
