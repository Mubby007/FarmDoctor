import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { PageLoader } from '../auth/Loader'

const heading = "font-['Bricolage_Grotesque'] leading-[1.15]"
const button = 'flex h-12 flex-1 items-center justify-center rounded-2xl text-[15px] font-semibold'

export default function Home() {
  const [session, setSession] = useState<Session | null | undefined>(undefined)
  const [loggingOut, setLoggingOut] = useState(false)
  const navigate = useNavigate()


  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
  }, [])

  if (session === undefined) return <PageLoader />

async function handleLogout() {
  setLoggingOut(true)
  const { error } = await supabase.auth.signOut()

  if (error) {
    alert(error.message)
    setLoggingOut(false)
    return
  }

  navigate('/login', { replace: true })
}
  if (session === null) return <Navigate to="/login" replace />

  const name = session.user.user_metadata.name || 'Farmer'

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[390px] flex-col bg-[#eef5e4] text-left leading-[1.35] text-[#132a1a]">
      <link rel="stylesheet" precedence="default"
        href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&display=swap" />

      
      <div className="flex flex-1 flex-col gap-3 px-4 py-3.5">
        <section className="rounded-[22px] bg-[#ffc531] p-4">
          <h2 className={`${heading} text-[28px] font-bold`}>Sick leaf? Snap it.</h2>
          <p className="mt-1 text-[15px]">Get likely causes and next steps.</p>
          <div className="mt-3.5 flex gap-2.5">
            <Link to="/scan" className={`${button} bg-[#132a1a] text-white`}>Take a photo</Link>
            <Link to="/scan" className={`${button} bg-white text-[#132a1a]`}>Speak</Link>
          </div>
        </section>

        <div className="flex gap-2.5">
          <div className="flex-1 rounded-[22px] bg-white p-4">
            <h2 className={`${heading} text-[34px] font-bold`}>3</h2>
            <p className="mt-1 text-sm">crop checks</p>
          </div>
          <div className="flex-1 rounded-[22px] bg-[#b32f19] p-4 text-white">
            <h2 className={`${heading} text-[34px] font-bold`}>1</h2>
            <p className="mt-1 text-sm">needs attention</p>
          </div>
        </div>

        <section className="rounded-[22px] bg-white p-4 text-sm">
          <h2 className={`${heading} text-xl font-bold`}>My crops</h2>
          <p className="mt-1">Tomato: check lower leaves</p>
          <p className="mt-1">Cassava: looking healthy</p>
        </section>

        <section className="rounded-[22px] bg-[#cfe8b8] p-4 text-sm">
          <h2 className={`${heading} text-xl font-bold`}>Today’s farm tip</h2>
          <p className="mt-1">Look under leaves early in the morning to spot pests.</p>
        </section>
      </div>

      <nav className="sticky bottom-3.5 mx-3 mb-3.5 flex gap-1.5 rounded-3xl bg-[#14532d] p-2">
        <Link to="/home" className={`${button} bg-[#ffc531] text-[#132a1a]`}>Home</Link>
        <Link to="/community" className={`${button} text-white`}>Community</Link>
        <Link to="/profile" className={`${button} text-white`}>Profile</Link>
      </nav>
    </main>
  )
}