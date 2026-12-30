import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { PageLoader } from './Loader'

export default function ProtectedRoute() {
  const [session, setSession] = useState<Session | null | undefined>(undefined)
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])

  async function handleLogout() {
    setLoggingOut(true)
    const { error } = await supabase.auth.signOut()
    if (error) alert(error.message)
    setLoggingOut(false)
  }

  if (session === undefined) return <PageLoader />
  if (!session) return <Navigate to="/login" replace />

  const name = session.user.user_metadata.name || 'Farmer'

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[390px] flex-col bg-[#eef5e4] text-left leading-[1.35] text-[#132a1a]">
      <link rel="stylesheet" precedence="default"
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&display=swap" />

      <header className="flex items-start justify-between gap-3 rounded-b-[32px] bg-[#14532d] px-5 pt-7 pb-[22px] text-white">
        <div className="min-w-0">
          <h1 className="font-['Bricolage_Grotesque'] text-[30px] leading-[1.15] font-extrabold break-words">Hello, {name}</h1>
          <p className="mt-1 text-sm">Let’s see how your farm is doing.</p>
        </div>
        <button onClick={handleLogout} disabled={loggingOut}
          className="min-h-11 shrink-0 cursor-pointer rounded-2xl border border-white/40 px-4 text-sm font-semibold disabled:opacity-60">
          {loggingOut ? 'Logging out…' : 'Log out'}
        </button>
      </header>

      <Outlet />
    </div>
  )
}