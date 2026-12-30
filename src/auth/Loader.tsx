import type { ReactNode } from 'react'

export function PageLoader() {
  return (
    <div role="status" className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-[#eef5e4] text-[#14532d]">
      <span className="size-12 animate-spin rounded-full border-4 border-[#14532d]/20 border-t-[#14532d]" />
      <p className="font-semibold">Loading your farm…</p>
    </div>
  )
}

export function SubmitButton({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <button disabled={loading} className="btn btn-green gap-2 disabled:opacity-70">
      {loading && <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
      {loading ? 'Please wait…' : children}
    </button>
  )
}