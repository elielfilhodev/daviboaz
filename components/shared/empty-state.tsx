import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: string;
  onAction?: () => void;
};

export function EmptyState({ title, description, action, onAction }: EmptyStateProps) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center gap-4 py-14 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-amber-100 text-primary">
          <Sparkles className="size-6" />
        </span>
        <div>
          <h3 className="font-serif text-2xl font-semibold">{title}</h3>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p>
        </div>
        {action && onAction ? <Button onClick={onAction}>{action}</Button> : null}
      </CardContent>
    </Card>
  );
}
