import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

export default function RecipeBooks() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [newName, setNewName] = useState('')
  const [isShared, setIsShared] = useState(false)
  const [creating, setCreating] = useState(false)
  const [shareBookId, setShareBookId] = useState(null)
  const [shareEmail, setShareEmail] = useState('')
  const [sharing, setSharing] = useState(false)
  const [shareMsg, setShareMsg] = useState('')

  useEffect(() => { loadBooks() }, [])

  async function loadBooks() {
    setLoading(true)
    const { data: owned } = await supabase.from('recipe_books').select('*').eq('owner_id', user.id).order('created_at')
    const { data: member } = await supabase.from('recipe_book_members').select('book_id').eq('user_id', user.id)
    const memberIds = member?.map(m => m.book_id) ?? []
    let shared = []
    if (memberIds.length > 0) {
      const { data } = await supabase.from('recipe_books').select('*').in('id', memberIds)
      shared = data ?? []
    }
    const ownedIds = new Set((owned ?? []).map(b => b.id))
    setBooks([...(owned ?? []), ...shared.filter(s => !ownedIds.has(s.id))])
    setLoading(false)
  }

  async function createBook() {
    if (!newName.trim()) return
    setCreating(true)
    const { data } = await supabase.from('recipe_books').insert({
      name: newName.trim(), owner_id: user.id, is_shared: isShared,
    }).select().single()
    if (data) {
      setBooks(b => [...b, data])
      setNewName('')
      setIsShared(false)
      setShowCreate(false)
    }
    setCreating(false)
  }

  async function shareBook() {
    if (!shareEmail.trim() || !shareBookId) return
    setSharing(true)
    setShareMsg('')

    // Find user by email in profiles
    const { data: target } = await supabase.from('profiles').select('id').eq('email', shareEmail.trim().toLowerCase()).single()
    if (!target) {
      setShareMsg('No user found with that email.')
      setSharing(false)
      return
    }

    // Check not already a member
    const { data: existing } = await supabase.from('recipe_book_members')
      .select('id').eq('book_id', shareBookId).eq('user_id', target.id).single()
    if (existing) {
      setShareMsg('That user already has access.')
      setSharing(false)
      return
    }

    await supabase.from('recipe_book_members').insert({ book_id: shareBookId, user_id: target.id })
    setShareMsg('Shared successfully!')
    setSharing(false)
  }

  const inputStyle = {
    width: '100%', padding: '0.75rem', background: '#1e1e1e', border: '1px solid #2a2a2a',
    borderRadius: '8px', color: '#fff', fontSize: '0.9rem', boxSizing: 'border-box', outline: 'none',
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
        <span style={{ color: '#fff', fontWeight: 600 }}>Recipe Books</span>
        <button onClick={() => setShowCreate(v => !v)}
          style={{ background: 'none', border: 'none', color: '#c8a96e', fontSize: '1.4rem', cursor: 'pointer' }}>+</button>
      </div>

      <div style={{ padding: '1rem', paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))' }}>
        {/* Create form */}
        {showCreate && (
          <div style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
            <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Book name"
              style={{ ...inputStyle, marginBottom: '0.75rem' }} />
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ccc', fontSize: '0.9rem', marginBottom: '0.75rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={isShared} onChange={e => setIsShared(e.target.checked)} />
              Shared book
            </label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button onClick={createBook} disabled={creating || !newName.trim()}
                style={{ flex: 1, padding: '0.65rem', background: '#c8a96e', border: 'none', borderRadius: '8px', color: '#121212', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>
                {creating ? 'Creating…' : 'Create'}
              </button>
              <button onClick={() => setShowCreate(false)}
                style={{ flex: 1, padding: '0.65rem', background: '#2a2a2a', border: 'none', borderRadius: '8px', color: '#ccc', cursor: 'pointer', fontSize: '0.9rem' }}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Books list */}
        {loading ? (
          <p style={{ color: '#555', textAlign: 'center', padding: '2rem 0' }}>Loading…</p>
        ) : books.length === 0 ? (
          <p style={{ color: '#555', textAlign: 'center', padding: '2rem 0' }}>No recipe books yet. Create one!</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {books.map(book => (
              <div key={book.id} style={{ background: '#1a1a1a', borderRadius: '12px', border: '1px solid #2a2a2a', overflow: 'hidden' }}>
                <div style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                  onClick={() => navigate(`/?book=${book.id}`)}>
                  <div>
                    <p style={{ color: '#fff', fontWeight: 600, margin: '0 0 0.2rem', fontSize: '1rem' }}>{book.name}</p>
                    <p style={{ color: '#555', margin: 0, fontSize: '0.8rem' }}>
                      {book.is_shared ? '👥 Shared' : '🔒 Personal'} · {book.owner_id === user.id ? 'Owner' : 'Member'}
                    </p>
                  </div>
                  <span style={{ color: '#444', fontSize: '1rem' }}>›</span>
                </div>

                {/* Share section for owned shared books */}
                {book.owner_id === user.id && (
                  <div style={{ borderTop: '1px solid #222', padding: '0.75rem 1rem' }}>
                    {shareBookId === book.id ? (
                      <div>
                        <input value={shareEmail} onChange={e => setShareEmail(e.target.value)}
                          placeholder="friend@email.com" type="email"
                          style={{ ...inputStyle, marginBottom: '0.5rem' }} />
                        {shareMsg && <p style={{ color: shareMsg.includes('success') ? '#7ec87e' : '#e09090', fontSize: '0.8rem', marginBottom: '0.5rem' }}>{shareMsg}</p>}
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button onClick={shareBook} disabled={sharing}
                            style={{ flex: 1, padding: '0.5rem', background: '#c8a96e', border: 'none', borderRadius: '6px', color: '#121212', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' }}>
                            {sharing ? 'Sharing…' : 'Share'}
                          </button>
                          <button onClick={() => { setShareBookId(null); setShareEmail(''); setShareMsg('') }}
                            style={{ flex: 1, padding: '0.5rem', background: '#2a2a2a', border: 'none', borderRadius: '6px', color: '#ccc', cursor: 'pointer', fontSize: '0.85rem' }}>
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button onClick={() => { setShareBookId(book.id); setShareMsg('') }}
                        style={{ background: 'none', border: 'none', color: '#888', fontSize: '0.85rem', cursor: 'pointer', padding: 0 }}>
                        + Invite by email
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
