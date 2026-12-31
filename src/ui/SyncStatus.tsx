export function SyncStatus({ synced }: { synced: boolean }) {
  return (
    <p className="text-sm text-muted">{synced ? 'Synced' : 'Saved on phone'}</p>
  )
}
