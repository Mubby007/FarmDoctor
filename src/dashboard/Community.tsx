import { useState } from 'react'
import { Link } from 'react-router'

const heading = "font-['Bricolage_Grotesque'] text-xl leading-[1.15] font-bold"
const button = 'flex h-12 items-center justify-center rounded-2xl text-[15px] font-semibold'

const filters = ['All', 'Disease', 'Pests', 'Soil']

const questions = [
  { id: '1', category: 'Disease', title: 'Why are my tomato leaves turning yellow?',
    details: 'John, 2 hours ago. 12 votes, 5 answers', action: 'Help John' },
  { id: '2', category: 'Disease', title: 'Brown spots on cassava leaves',
    details: 'Amina, today. 7 votes, no accepted answer', action: 'Share your advice' },
]

export default function Community() {
  const [filter, setFilter] = useState('All')
  const shown = questions.filter(q => filter === 'All' || q.category === filter)

  return (
    <main className="mx-auto flex flex-1 w-full max-w-[390px] flex-col bg-[#eef5e4] text-left leading-[1.35] text-[#132a1a]">
      
      <div className="flex flex-1 flex-col gap-3 px-4 py-3.5">
        <Link to="/ask" className={`${button} bg-[#ffc531]`}>Ask a question</Link>

        <div className="grid grid-cols-4 gap-2.5">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`${button} cursor-pointer bg-white aria-pressed:ring-inset aria-pressed:ring-[#14532d] ${filter === f && f !== 'All' ? 'ring-2' : ''}`}>
              {f}
            </button>
          ))}
        </div>

        {shown.map(q => (
          <article key={q.id} className="rounded-[22px] bg-white p-4">
            <h2 className={heading}>{q.title}</h2>
            <p className="mt-1 text-sm">{q.details}</p>
            <Link to={`/community/${q.id}`} className={`${button} mt-2.5 w-fit bg-[#14532d] px-4 text-white`}>
              {q.action}
            </Link>
          </article>
        ))}
        {shown.length === 0 && <p>No questions here yet.</p>}

        <section className="rounded-[22px] bg-[#cfe8b8] p-4">
          <h2 className={heading}>Solved this week</h2>
          <p className="mt-1 text-sm">Check drainage before adding fertiliser.</p>
        </section>
      </div>

      <nav className="sticky bottom-3.5 mx-3 mb-3.5 flex gap-1.5 rounded-3xl bg-[#14532d] p-2">
        <Link to="/home" className={`${button} flex-1 text-white`}>Home</Link>
        <Link to="/community" className={`${button} flex-1 bg-[#ffc531]`}>Community</Link>
        <Link to="/profile" className={`${button} flex-1 text-white`}>Profile</Link>
      </nav>
    </main>
  )
}