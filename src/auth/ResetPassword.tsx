import { useState, type SyntheticEvent } from 'react'
import { Link } from 'react-router'
import { supabase } from '../lib/supabase'
import { SubmitButton } from './Loader'

export default function ResetPassword() {
  const [message, setMessage] = useState('')
 const [loading, setLoading] = useState(false)
  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const password = String(new FormData(e.currentTarget).get('password'))
    const { error } = await supabase.auth.updateUser({ password })
    setMessage(error ? error.message : 'Password changed.')
  }

  return (
    <main className="page">
      <div className="container-sm">
        <header className="page-header">
          <h1 className="title">New password</h1>
          <p className="mt-1.5">Choose one you can remember.</p>
        </header>

        <form onSubmit={handleSubmit} className="form">
          <label className="field">
            New password
            <input name="password" type="password" minLength={8}
              autoComplete="new-password" required className="input" />
          </label>
          <SubmitButton loading={loading}>Save password</SubmitButton>
          <Link to="/login" className="btn btn-plain">Back to log in</Link>
          {message && <p role="status">{message}</p>}
        </form>
      </div>
    </main>
  )
}