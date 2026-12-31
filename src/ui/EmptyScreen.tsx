export function EmptyScreen({ title }: { title: string }) {
  return (
    <main className="p-4 pb-28">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-4 rounded-card bg-surface p-6 text-muted">
        Nothing here yet.
      </p>
    </main>
  )
}
