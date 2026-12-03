import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/shadcn/button";

interface ArrayFieldProps<T> {
  label: string;
  items: T[] | undefined;
  onAdd: () => void;
  onRemove: (index: number) => void;
  renderItem: (item: T, index: number) => React.ReactNode;
  emptyMessage?: string;
  className?: string;
  maxItems?: number;
  noWrapper?: boolean;
  /** Error for the list as a whole, e.g. when too few items were added. */
  error?: string;
}

export function ArrayField<T>({
  label,
  items = [],
  onAdd,
  onRemove,
  renderItem,
  emptyMessage = "No items",
  className = "",
  maxItems,
  noWrapper = false,
  error,
}: ArrayFieldProps<T>) {
  const currentCount = items?.length || 0;
  const isMaxReached = maxItems !== undefined && currentCount >= maxItems;

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium">{label}</label>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onAdd}
          disabled={isMaxReached}
          className="flex items-center gap-1"
          title={isMaxReached ? `Maximum of ${maxItems} items allowed` : undefined}
        >
          <Plus className="h-4 w-4" />
          Add {label}
        </Button>
      </div>

      {error && (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      )}

      {items.length === 0 ? (
        <p className="text-sm text-muted-foreground italic">{emptyMessage}</p>
      ) : (
        <div className="space-y-4">
          {items.map((item, index) =>
            noWrapper ? (
              <div key={index}>{renderItem(item, index)}</div>
            ) : (
              <div key={index} className="flex items-start gap-4 p-4 border rounded-md bg-card">
                <div className="flex-1 min-w-0 space-y-3">{renderItem(item, index)}</div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemove(index)}
                  className="shrink-0 mt-1"
                  title={`Remove ${label}`}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
