export default function Loading() {
  return (
    <div role="status" className="space-y-5">
      <span className="sr-only">Loading products</span>
      <div className="h-9 w-40 animate-pulse rounded-lg bg-muted" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="rounded-xl border bg-card p-3">
            <div className="aspect-square animate-pulse rounded-lg bg-muted" />
            <div className="mt-3 h-4 w-3/4 animate-pulse rounded bg-muted" />
            <div className="mt-2 h-4 w-1/3 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}
