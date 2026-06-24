import { useState } from 'react'
import { signIn } from '../lib/supabase.js'

export default function Login() {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    const { error: err } = await signIn(email, password)
    if (err) { setError(err.message); setLoading(false) }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo" style={{background:'transparent', width:'auto', height:'auto'}}>
          <img
            src="/soci-logo.jpeg"
            alt="SOCI"
            style={{width:70, height:70, borderRadius:'50%', objectFit:'cover', border:'3px solid #0369A1', margin:'0 auto'}}
            onError={e => { e.target.style.display='none'; e.target.parentNode.style.cssText='width:56px;height:56px;background:#0369A1;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#F59E0B;font-size:1.5rem;font-weight:700;margin:0 auto 1rem'; e.target.parentNode.textContent='S' }}
          />
        </div>
        <h1 className="login-title">SOCI Admin Portal</h1>
        <p className="login-sub">Seeds for Change Initiative · Content Manager</p>

        {error && <div className="login-error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email" type="email" required
              placeholder="admin@seedsforchange.org.sl"
              value={email} onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password" type="password" required
              placeholder="••••••••"
              value={password} onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign in to dashboard'}
          </button>
        </form>

        <p style={{fontSize:'0.72rem', color:'#9CA3AF', textAlign:'center', marginTop:'1.25rem'}}>
          Access restricted to authorised SOCI administrators only.
        </p>
      </div>
    </div>
  )
}
