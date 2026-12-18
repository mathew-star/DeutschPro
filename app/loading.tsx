/** Shared fallback for route segments without a more specific skeleton. */
export default function Loading() {
  return (
    <main aria-busy="true" aria-label="Loading page" className="mx-auto min-h-dvh max-w-5xl px-5 py-12 sm:px-8">
      <span role="status" className="sr-only">Loading page…</span>
      <div aria-hidden className="animate-pulse motion-reduce:animate-none">
        <div className="mb-4 h-4 w-32 rounded bg-black/5" />
        <div className="mb-4 h-10 w-3/4 rounded bg-black/5" />
        <div className="mb-10 h-5 w-full rounded bg-black/5" />
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((key) => <div key={key} className="h-48 rounded-2xl border border-black/5 bg-black/5" />)}
        </div>
      </div>
    </main>
  );
}
