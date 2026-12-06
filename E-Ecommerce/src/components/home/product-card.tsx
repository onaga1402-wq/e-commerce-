import { discountPercent } from "@/lib/product";
import type { Product } from "@/types/catalog";
import { CatalogImage } from "./catalog-image";
import { PriceTag } from "./price-tag";
import { RatingStars } from "./rating-stars";
import Link from "next/link";

export function ProductCard({ product }: { product: Product }) {
  const percent = discountPercent(product);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white">
      <div className="relative aspect-square bg-white">
        <span className="absolute inset-3">
          <CatalogImage
            src={product.imageCover}
            alt=""
            sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
          />
        </span>
        {percent ? (
          <span className="pointer-events-none absolute top-2 left-2 z-10 rounded-md bg-rose-600 px-1.5 py-0.5 text-xs font-semibold text-white">
            -{percent}%
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col px-3 pt-2 pb-3">
        <p className="truncate text-xs text-copy">{product.category.name}</p>
        <Link
          href={`/product/${product._id}`}
          className="mt-1 line-clamp-2 min-h-10 text-sm font-medium text-navy"
        >
          {product.title}
        </Link>
        <div className="mt-1">
          <RatingStars
            value={product.ratingsAverage}
            count={product.ratingsQuantity}
          />
        </div>
        <div className="mt-auto pt-3">
          <PriceTag product={product} stacked />
          {product.quantity <= 0 ? (
            <p className="mt-1 text-xs font-medium text-rose-700">
              Out of stock
            </p>
          ) : null}
        </div>
      </div>
    </article>
  );
}
