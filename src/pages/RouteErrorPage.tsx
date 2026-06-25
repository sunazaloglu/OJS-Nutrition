import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

export function RouteErrorPage() {
  const err = useRouteError()

  let title = 'Bir hata oluştu'
  let detail: string | null = null

  if (isRouteErrorResponse(err)) {
    title = `${err.status} ${err.statusText}`
    detail = typeof err.data === 'string' ? err.data : JSON.stringify(err.data)
  } else if (err instanceof Error) {
    detail = err.message
  } else {
    detail = String(err)
  }

  return (
    <div className="px-4 py-16">
      <div className="mx-auto max-w-2xl rounded-3xl border border-rose-500/30 bg-rose-500/10 p-8">
        <div className="text-2xl font-extrabold text-white">{title}</div>
        {detail ? (
          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-words text-sm text-white/80">
            {detail}
          </pre>
        ) : null}
        <a
          href="/"
          className="mt-6 inline-block rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[#070a12]"
        >
          Ana sayfaya dön
        </a>
      </div>
    </div>
  )
}
