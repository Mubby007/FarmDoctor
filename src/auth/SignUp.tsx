import { useState, type SyntheticEvent } from 'react'
import { Link } from 'react-router'
import { supabase } from '../lib/supabase'
import { SubmitButton } from './Loader'

export default function SignUp() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

 async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
  e.preventDefault()
  const form = new FormData(e.currentTarget)
  setMessage('Please wait…')
  setLoading(true)

  const { data, error } = await supabase.auth.signUp({
    email: String(form.get('email')),
    password: String(form.get('password')),
    options: { data: { name: form.get('name'), crop: form.get('crop') } },
  })

  if (error) setMessage(error.message)
  else if (data.session) setMessage('Account created. You are logged in.')
  else setMessage('Check your email to confirm your account.')
}

  return (
    <main className="page">
      <div className="container-sm">
        <header className="page-header">
          <h1 className="title">Join the farm family</h1>
          <p className="mt-1.5">It takes about a minute.</p>
        </header>

        <form onSubmit={handleSubmit} className="form">
          <label className="field">
            Your name
            <input name="name" autoComplete="name" required className="input" />
          </label>
          <label className="field">
            Email
            <input name="email" type="email" autoComplete="email" required className="input" />
          </label>
          <label className="field">
            Create password
            <input name="password" type="password" minLength={8}
              autoComplete="new-password" required className="input" />
          </label>
          <SubmitButton loading={loading}>Create my account</SubmitButton>  
          <Link to="/login" className="btn btn-plain">I already have an account</Link>
          {message && <p role="status">{message}</p>}
        </form>
      </div>
    </main>
  )
}