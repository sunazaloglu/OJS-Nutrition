export function PageLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="flex flex-col items-center gap-4 text-white/70">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-white/80" />
        <div className="text-sm font-semibold">Yükleniyor…</div>
      </div>
    </div>
  )
}
