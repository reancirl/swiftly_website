import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ProductLogo } from "@/components/brand/ProductLogo";
import type { ProductItem } from "@/lib/content";

type ProductCardProps = {
  product: ProductItem;
  showClientLink?: boolean;
};

export function ProductCard({
  product,
  showClientLink = false,
}: ProductCardProps) {
  const ctaClasses =
    "inline-flex items-center gap-1.5 text-xs font-bold text-emerald-deep hover:text-emerald-mid transition-colors";

  return (
    <article className="card-playful flex h-full flex-col rounded-3xl border-2 border-border-soft bg-white p-6 hover:border-emerald-mid/45">
      <div className="flex items-start justify-between gap-3">
        <ProductLogo productId={product.id} size={48} />

        <span className="inline-flex items-center rounded-full bg-surface-soft border border-border-soft px-3 py-1 font-mono text-[0.66rem] font-medium text-emerald-deep">
          {product.category}
        </span>
      </div>

      <h3 className="mt-5 font-display text-xl font-extrabold tracking-tightish text-ink">
        {product.name}
      </h3>

      <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
        {product.description}
      </p>

      <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-soft/70">
        {product.external ? (
          <a
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            className={ctaClasses}
          >
            {product.ctaLabel}
            <ExternalLink size={13} />
          </a>
        ) : (
          <Link href={product.href} className={ctaClasses}>
            {product.ctaLabel}
            <ArrowRight size={13} />
          </Link>
        )}

        {showClientLink &&
          product.clientProjectSlug &&
          product.clientProjectLabel && (
            <Link
              href={`/work/${product.clientProjectSlug}`}
              className="text-[0.72rem] font-medium text-ink-subtle hover:text-emerald-deep underline underline-offset-4 decoration-border-soft hover:decoration-emerald-mid/50 transition-colors"
            >
              {product.clientProjectLabel}
            </Link>
          )}
      </div>
    </article>
  );
}
