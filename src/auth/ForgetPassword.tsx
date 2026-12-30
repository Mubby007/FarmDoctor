import { useState, type SyntheticEvent } from 'react'
import { Link } from 'react-router'
import { supabase } from '../lib/supabase'
import { SubmitButton } from './Loader'

export default function ForgotPassword() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
  e.preventDefault()
  const email = String(new FormData(e.currentTarget).get('email'))
  setMessage('Please wait…')
  setLoading(true)

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  })
  setMessage(error ? error.message : 'Check your email for the reset link.')
}


  return (
    <main className="page">
      <div className="container-sm">
        <header className="page-header">
          <h1 className="title">Forgot password?</h1>
          <p className="mt-1.5">We’ll email you a reset link.</p>
        </header>

        <form onSubmit={handleSubmit} className="form">
          <label className="field">
            Email
            <input name="email" type="email" autoComplete="email" required className="input" />
          </label>
          <SubmitButton loading={loading}>Send reset link</SubmitButton>
          <Link to="/login" className="btn btn-plain">Back to log in</Link>
          {message && <p role="status">{message}</p>}
        </form>
      </div>
    </main>
  )
}