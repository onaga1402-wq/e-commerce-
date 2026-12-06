import { ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <span className="flex size-8 items-center justify-center rounded-lg bg-fresh text-white">
        <ShoppingBag className="size-4" aria-hidden="true" />
      </span>
      <span
        className={cn(
          "text-lg font-bold tracking-tight",
          inverted ? "text-white" : "text-navy",
        )}
      >
        Fresh<span className="text-fresh">Cart</span>
      </span>
    </span>
  );
}
