"use client";

import { useState } from "react";
import { Heart, Minus, Plus, Share2, ShoppingCart, Zap } from "lucide-react";
import { formatEgpAmount } from "@/lib/product";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function ProductPurchase({
  title,
  unitPrice,
  stock,
}: {
  title: string;
  unitPrice: number;
  stock: number;
}) {
  const available = Math.max(0, stock);
  const [quantity, setQuantity] = useState(available > 0 ? 1 : 0);
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const inStock = available > 0;
  const total = unitPrice * quantity;

  function changeQuantity(next: number) {
    if (!inStock) return;
    setQuantity(Math.min(available, Math.max(1, next)));
  }

  async function share() {
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setNotice("Product link copied.");
    } catch {
      setNotice("Copy the address bar to share this product.");
    }
  }

  return (
    <div className="mt-5">
      <p className="text-sm font-medium text-navy" id="quantity-label">
        Quantity
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <div
          className="inline-flex h-10 items-center rounded-lg border border-line"
          role="group"
          aria-labelledby="quantity-label"
        >
          <button
            type="button"
            className={cn(
              "flex size-10 items-center justify-center text-navy disabled:cursor-not-allowed disabled:opacity-40",
              focusRing,
            )}
            aria-label="Decrease quantity"
            disabled={!inStock || quantity <= 1}
            onClick={() => changeQuantity(quantity - 1)}
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span className="min-w-8 text-center text-sm font-semibold text-navy tabular-nums">
            {quantity}
          </span>
          <button
            type="button"
            className={cn(
              "flex size-10 items-center justify-center text-navy disabled:cursor-not-allowed disabled:opacity-40",
              focusRing,
            )}
            aria-label="Increase quantity"
            disabled={!inStock || quantity >= available}
            onClick={() => changeQuantity(quantity + 1)}
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
        <p className="text-sm text-copy">
          {available.toLocaleString("en-US")} available
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
        <p className="text-sm text-copy">Total Price</p>
        <p className="text-lg font-semibold text-fresh">
          {inStock ? formatEgpAmount(total, true) : "Unavailable"}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          className={cn(
            "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-fresh px-4 text-sm font-semibold text-white hover:bg-fresh-dark disabled:cursor-not-allowed disabled:opacity-50",
            focusRing,
          )}
          disabled={!inStock}
          onClick={() =>
            setNotice(
              `Added ${quantity} ${quantity === 1 ? "item" : "items"} to your cart.`,
            )
          }
        >
          <ShoppingCart className="size-4" aria-hidden="true" />
          Add to Cart
        </button>
        <button
          type="button"
          className={cn(
            "inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-white hover:bg-navy disabled:cursor-not-allowed disabled:opacity-50",
            focusRing,
          )}
          disabled={!inStock}
          onClick={() =>
            setNotice(
              `Buy now selected for ${quantity} ${quantity === 1 ? "item" : "items"}.`,
            )
          }
        >
          <Zap className="size-4" aria-hidden="true" />
          Buy Now
        </button>
      </div>

      <div className="mt-3 grid grid-cols-[2.5rem_minmax(0,1fr)_2.5rem] items-center">
        <span />
        <button
          type="button"
          className={cn(
            "inline-flex items-center justify-center gap-2 justify-self-center rounded-md px-2 py-2 text-sm text-copy hover:text-navy",
            focusRing,
          )}
          aria-pressed={saved}
          onClick={() => {
            const next = !saved;
            setSaved(next);
            setNotice(next ? "Saved to your wishlist." : "Removed from your wishlist.");
          }}
        >
          <Heart
            className={cn("size-4", saved && "fill-rose-500 text-rose-500")}
            aria-hidden="true"
          />
          {saved ? "Saved to Wishlist" : "Add to Wishlist"}
        </button>
        <button
          type="button"
          className={cn(
            "flex size-10 items-center justify-center justify-self-end rounded-lg border border-line text-copy hover:text-navy",
            focusRing,
          )}
          aria-label="Share product"
          onClick={() => void share()}
        >
          <Share2 className="size-4" aria-hidden="true" />
        </button>
      </div>

      {notice ? (
        <p className="mt-2 text-center text-sm text-navy" role="status">
          {notice}
        </p>
      ) : null}
    </div>
  );
}
