import { Container } from "@/components/layout/container";

export function ProductDetailSkeleton() {
  return (
    <div className="animate-pulse" aria-busy="true">
      <p className="sr-only">Loading product</p>
      <Container className="py-5 sm:py-8">
        <div className="h-4 w-64 rounded bg-zinc-100" />
        <div className="mt-4 grid grid-cols-1 gap-6 rounded-xl border border-line p-4 sm:p-6 lg:grid-cols-5 lg:gap-8 lg:p-8">
          <div className="aspect-square rounded-lg bg-zinc-100 lg:col-span-2" />
          <div className="space-y-3 lg:col-span-3">
            <div className="h-6 w-40 rounded bg-zinc-100" />
            <div className="h-8 w-4/5 rounded bg-zinc-100" />
            <div className="h-8 w-32 rounded bg-zinc-100" />
            <div className="h-16 w-full rounded bg-zinc-100" />
            <div className="h-12 w-full rounded bg-zinc-100" />
          </div>
        </div>
      </Container>
    </div>
  );
}
