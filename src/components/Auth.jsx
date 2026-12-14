import { useState } from 'react'
import { supabase } from '../lib/supabase'
import Logo from './Logo'

export default function Auth() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: window.location.origin },
    })
    if (error) setError(error.message)
    else setSent(true)
    setLoading(false)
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

      {sent ? (
        <div style={{ textAlign: 'center', color: '#ccc' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📬</div>
          <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: '#fff' }}>Check your email</p>
          <p style={{ color: '#888', fontSize: '0.9rem' }}>We sent a magic link to <strong style={{ color: '#ccc' }}>{email}</strong></p>
        </div>
      ) : (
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
            {loading ? 'Sending…' : 'Send magic link'}
          </button>
        </form>
      )}
    </div>
  )
}
