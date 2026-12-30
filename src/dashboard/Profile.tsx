import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import type { User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { PageLoader } from '../auth/Loader'

const heading = "font-['Bricolage_Grotesque'] leading-[1.15]"
const button = 'flex h-12 cursor-pointer items-center justify-center rounded-2xl text-[15px] font-semibold'
const stats = [['4', 'questions'], ['9', 'answers'], ['3', 'accepted']]

export default function Profile() {
  const [user, setUser] = useState<User | null>(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
  }, [])

  if (!user) return <PageLoader />

  const name = user.user_metadata.name || 'Farmer'
  const crop = user.user_metadata.crop

  return (
    <main className="mx-auto flex flex-1 w-full max-w-[390px] flex-col bg-[#eef5e4] text-left leading-[1.35] text-[#132a1a]">
      
      <div className="flex flex-1 flex-col gap-3 px-4 py-3.5">
        <section className="rounded-[22px] bg-[#ffc531] p-4">
          <h2 className={`${heading} text-[26px] font-bold`}>Helpful Neighbour</h2>
          <p className="mt-1 text-sm">2 more accepted answers to reach Village Expert.</p>
          <div className="mt-3 h-3 rounded-full bg-white">
            <div className="h-3 w-[60%] rounded-full bg-[#14532d]" />
          </div>
        </section>

        <div className="grid grid-cols-3 gap-2.5">
          {stats.map(([number, label]) => (
            <div key={label} className="rounded-[22px] bg-white p-4">
              <h2 className={`${heading} text-[30px] font-bold`}>{number}</h2>
              <p className="mt-1 text-sm">{label}</p>
            </div>
          ))}
        </div>

        <section className="rounded-[22px] bg-white p-4 text-sm">
          <h2 className={`${heading} text-xl font-bold`}>My crop history</h2>
          <p className="mt-1">Tomato, yellow leaves: monitoring</p>
          <p className="mt-1">Cassava, leaf check: healthy</p>
        </section>

        <button className={`${button} bg-white`} onClick={() => setMessage('Languages are coming soon.')}>
          Change language
        </button>
        <button className={`${button} bg-white`} onClick={() => setMessage('Editing is coming soon.')}>
          Edit my farm
        </button>
        {message && <p role="status" className="text-center text-sm">{message}</p>}
      </div>

      <nav className="sticky bottom-3.5 mx-3 mb-3.5 flex gap-1.5 rounded-3xl bg-[#14532d] p-2">
        <Link to="/home" className={`${button} flex-1 text-white`}>Home</Link>
        <Link to="/community" className={`${button} flex-1 text-white`}>Community</Link>
        <Link to="/profile" className={`${button} flex-1 bg-[#ffc531]`}>Profile</Link>
      </nav>
    </main>
  )
}