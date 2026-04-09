import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'

export default function Settings() {
  const { user, profile, signOut, reloadProfile } = useAuth()
  const navigate = useNavigate()
  const [displayName, setDisplayName] = useState(profile?.display_name ?? '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  async function handleSave() {
    setSaving(true)
    await supabase.from('profiles').update({ display_name: displayName.trim() }).eq('id', user.id)
    await reloadProfile()
    setSaved(true)
    setSaving(false)
    setTimeout(() => setSaved(false), 2000)
  }

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  const inputStyle = {
    width: '100%', padding: '0.75rem', background: '#1e1e1e', border: '1px solid #2a2a2a',
    borderRadius: '8px', color: '#fff', fontSize: '0.95rem', boxSizing: 'border-box', outline: 'none',
  }

  return (
    <div style={{ background: '#121212', minHeight: '100dvh' }}>
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(18,18,18,0.95)', backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.75rem 1rem', paddingTop: 'calc(0.75rem + env(safe-area-inset-top))',
        borderBottom: '1px solid #222',
      }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#c8a96e', fontSize: '1rem', cursor: 'pointer' }}>← Back</button>
        <span style={{ color: '#fff', fontWeight: 600 }}>Settings</span>
        <div style={{ width: '50px' }} />
      </div>

      <div style={{ padding: '1.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))' }}>
        {/* Profile */}
        <section style={{ background: '#1a1a1a', borderRadius: '12px', padding: '1.25rem', border: '1px solid #2a2a2a' }}>
          <h2 style={{ color: '#c8a96e', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 1rem' }}>Profile</h2>
          <p style={{ color: '#666', fontSize: '0.85rem', margin: '0 0 1rem' }}>{user?.email}</p>
          <div style={{ marginBottom: '0.75rem' }}>
            <label style={{ color: '#888', fontSize: '0.8rem', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Display Name</label>
            <input value={displayName} onChange={e => setDisplayName(e.target.value)} placeholder="Your name" style={inputStyle} />
          </div>
          <button onClick={handleSave} disabled={saving}
            style={{ background: saved ? '#1e2a1e' : '#c8a96e', border: 'none', color: saved ? '#7ec87e' : '#121212', padding: '0.65rem 1.25rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>
            {saved ? '✓ Saved' : saving ? 'Saving…' : 'Save Changes'}
          </button>
        </section>

        {/* Data */}
        <section style={{ background: '#1a1a1a', borderRadius: '12px', padding: '1.25rem', border: '1px solid #2a2a2a' }}>
          <h2 style={{ color: '#c8a96e', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 1rem' }}>App</h2>
          <button onClick={() => navigate('/import')}
            style={{ background: 'none', border: '1px solid #2a2a2a', color: '#ccc', padding: '0.75rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem', width: '100%', marginBottom: '0.5rem', textAlign: 'left' }}>
            📋 Import Recipe from Text
          </button>
          <button onClick={() => navigate('/books')}
            style={{ background: 'none', border: '1px solid #2a2a2a', color: '#ccc', padding: '0.75rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem', width: '100%', textAlign: 'left' }}>
            📚 Manage Recipe Books
          </button>
        </section>

        {/* Account */}
        <section style={{ background: '#1a1a1a', borderRadius: '12px', padding: '1.25rem', border: '1px solid #2a2a2a' }}>
          <h2 style={{ color: '#c8a96e', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 1rem' }}>Account</h2>
          <button onClick={handleSignOut}
            style={{ background: 'none', border: '1px solid #3a1a1a', color: '#e09090', padding: '0.75rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem', width: '100%' }}>
            Sign Out
          </button>
        </section>
      </div>
    </div>
  )
}
