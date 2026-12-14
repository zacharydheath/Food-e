import { useState } from 'react'
import { supabase } from '../lib/supabase'
import Logo from './Logo'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(body.error || 'Could not sign in')
      // Success fires onAuthStateChange, and the app routes to the recipes.
      const { error } = await supabase.auth.verifyOtp({ token_hash: body.token_hash, type: 'magiclink' })
      if (error) throw error
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100dvh',
      background: '#121212',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
    }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <Logo size={56} style={{ color: '#c8a96e', margin: '0 auto 0.5rem' }} />
        <h1 style={{ color: '#fff', fontSize: '2rem', fontWeight: 700, margin: 0 }}>Food-e</h1>
        <p style={{ color: '#888', marginTop: '0.5rem', fontSize: '0.95rem' }}>Your personal recipe collection</p>
      </div>

      <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '340px' }}>
        <input
          type="email"
          placeholder="your@email.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          style={{
            width: '100%',
            padding: '0.9rem 1rem',
            background: '#1e1e1e',
            border: '1px solid #333',
            borderRadius: '10px',
            color: '#fff',
            fontSize: '1rem',
            boxSizing: 'border-box',
            marginBottom: '1rem',
            outline: 'none',
          }}
        />
        {error && <p style={{ color: '#ff6b6b', fontSize: '0.85rem', marginBottom: '0.75rem' }}>{error}</p>}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '0.9rem',
            background: loading ? '#333' : '#c8a96e',
            color: loading ? '#888' : '#121212',
            border: 'none',
            borderRadius: '10px',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? 'Signing in…' : 'Continue'}
        </button>
      </form>
    </div>
  )
}
