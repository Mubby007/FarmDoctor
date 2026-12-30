import { useState, type SyntheticEvent } from 'react'
import {Link, useNavigate} from 'react-router'
import { supabase } from '../lib/supabase'
import { SubmitButton } from '../auth/Loader'


export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
  e.preventDefault()
  setMessage('Please wait…')
  setLoading(true)
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  setMessage(error ? error.message : 'You are logged in.')
  if (error) setMessage(error.message)
else navigate('/home')
}

 return (
  <main className="page">
    <div className="container-sm">
      <header className="page-header">
        <h1 className="title">Welcome back</h1>
        <p className="mt-1.5">Your farm has missed you.</p>
      </header>

      <form onSubmit={handleSubmit} className="form">
        <label className="field">
          Email
          <input type="email" required className="input"
            value={email} onChange={e => setEmail(e.target.value)} />
        </label>
        <label className="field">
          Password
          <input type="password" required className="input"
            value={password} onChange={e => setPassword(e.target.value)} />
        </label>
        <SubmitButton loading={loading}>Log in</SubmitButton>
        <Link to="/signup" className="btn btn-yellow">Sign up</Link>
        <Link to="/forgot-password" className="btn btn-plain">Forgot password?</Link>
        {message && <p role="status">{message}</p>}
      </form>
    </div>
  </main>
)
}