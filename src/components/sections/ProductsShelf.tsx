import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "./ProductCard";
import { products } from "@/lib/content";

export function ProductsShelf() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-20 py-16 md:py-24 bg-surface-soft border-y border-border-soft"
    >
      <Container size="xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-base/35 bg-white px-3.5 py-1 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-emerald-deep shadow-2xs">
              <Sparkles
                size={12}
                className="text-gold-base"
                aria-hidden="true"
              />
              Our Products
            </span>
            <h2
              id="products-heading"
              className="mt-4 font-display text-3xl md:text-4xl font-extrabold tracking-display text-ink leading-[1.08]"
            >
              Software products built under{" "}
              <span className="text-emerald-deep">Swiftly PH.</span>
            </h2>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              Alongside our custom client builds, we also ship our own software
              products for real day-to-day operations.
            </p>
          </div>

          <Button
            href="/products"
            variant="outline"
            size="md"
            className="self-start md:self-end shrink-0"
          >
            View all products
            <ArrowRight size={15} />
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showClientLink
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
