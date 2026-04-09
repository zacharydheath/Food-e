import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

function parseRecipeText(text) {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean)
  const result = {
    title: '',
    description: '',
    ingredients: [],
    instructions: [],
    notes: '',
    prep_time_minutes: null,
    servings: null,
  }

  let section = 'header'
  let headerLines = []

  const ingPatterns = /^[\-•*]\s+|^\d+[\.\)]\s+|^(\d[\d\/\s]*(?:cup|tbsp|tsp|oz|lb|g|kg|ml|l|clove|can|bunch|pinch|dash|slice|piece|handful|large|medium|small|whole))/i
  const stepPatterns = /^step\s*\d+/i
  const numberedLine = /^\d+[\.\)]\s+/

  for (const line of lines) {
    const lower = line.toLowerCase()

    if (/^ingredients?:?$/i.test(line)) { section = 'ingredients'; continue }
    if (/^instructions?:?$|^directions?:?$|^method:?$|^steps?:?$/i.test(line)) { section = 'instructions'; continue }
    if (/^notes?:?$|^tips?:?$/i.test(line)) { section = 'notes'; continue }

    const prepMatch = lower.match(/prep(?:\s+time)?:?\s*(\d+)\s*(?:min|minutes?)?/)
    if (prepMatch) { result.prep_time_minutes = parseInt(prepMatch[1]); continue }
    const servMatch = lower.match(/serves?:?\s*(\d+)|servings?:?\s*(\d+)|makes?\s*(\d+)/)
    if (servMatch) { result.servings = parseInt(servMatch[1] || servMatch[2] || servMatch[3]); continue }

    if (section === 'header') {
      headerLines.push(line)
    } else if (section === 'ingredients') {
      const cleaned = line.replace(/^[\-•*]\s+/, '').replace(/^\d+[\.\)]\s+/, '')
      const parts = cleaned.match(/^([\d\/\s¼½¾⅓⅔⅛]+)?\s*(cup|tbsp|tsp|oz|lb|g|kg|ml|l|cloves?|cans?|bunch|pinch|dash|slices?|pieces?|handful|large|medium|small|whole)s?\s+(.+)/i)
      if (parts) {
        result.ingredients.push({ quantity: parts[1]?.trim() || '', unit: parts[2]?.trim() || '', name: parts[3]?.trim() || cleaned })
      } else {
        result.ingredients.push({ quantity: '', unit: '', name: cleaned })
      }
    } else if (section === 'instructions') {
      const cleaned = line.replace(stepPatterns, '').replace(numberedLine, '').trim()
      if (cleaned) result.instructions.push(cleaned)
    } else if (section === 'notes') {
      result.notes += (result.notes ? '\n' : '') + line
    }
  }

  // Process header lines
  if (headerLines.length > 0) result.title = headerLines[0]
  if (headerLines.length > 1) result.description = headerLines.slice(1).join(' ')

  // Fallback: if no sections detected, try to infer
  if (result.ingredients.length === 0 && result.instructions.length === 0 && lines.length > 1) {
    result.title = lines[0]
    result.description = lines.slice(1).join('\n')
  }

  return result
}

export default function RecipeImport() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [text, setText] = useState('')
  const [parsed, setParsed] = useState(null)
  const [books, setBooks] = useState([])
  const [bookId, setBookId] = useState('')
  const [saving, setSaving] = useState(false)
  const [step, setStep] = useState('input') // input | review

  async function loadBooks() {
    const { data: owned } = await supabase.from('recipe_books').select('*').eq('owner_id', user.id)
    const { data: member } = await supabase.from('recipe_book_members').select('book_id').eq('user_id', user.id)
    const memberIds = member?.map(m => m.book_id) ?? []
    let shared = []
    if (memberIds.length > 0) {
      const { data } = await supabase.from('recipe_books').select('*').in('id', memberIds)
      shared = data ?? []
    }
    const all = [...(owned ?? []), ...shared.filter(s => !owned?.find(o => o.id === s.id))]
    setBooks(all)
    if (all.length > 0) setBookId(all[0].id)
  }

  function handleParse() {
    if (!text.trim()) return
    const result = parseRecipeText(text)
    setParsed(result)
    setStep('review')
    loadBooks()
  }

  async function handleSave() {
    if (!parsed.title.trim()) return alert('Title is required')
    if (!bookId) return alert('Select a recipe book')
    setSaving(true)

    const { data: r, error } = await supabase.from('recipes').insert({
      book_id: bookId,
      title: parsed.title,
      description: parsed.description || null,
      notes: parsed.notes || null,
      prep_time_minutes: parsed.prep_time_minutes,
      servings: parsed.servings,
      is_archived: false,
      is_favorite: false,
      updated_at: new Date().toISOString(),
    }).select().single()

    if (error) { alert('Error saving'); setSaving(false); return }

    if (parsed.ingredients.length > 0) {
      await supabase.from('ingredients').insert(
        parsed.ingredients.filter(i => i.name).map((i, idx) => ({ recipe_id: r.id, ...i, sort_order: idx }))
      )
    }
    if (parsed.instructions.length > 0) {
      await supabase.from('instructions').insert(
        parsed.instructions.map((content, idx) => ({ recipe_id: r.id, step_number: idx + 1, content }))
      )
    }

    navigate(`/recipe/${r.id}/edit`)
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
        <button onClick={() => step === 'review' ? setStep('input') : navigate(-1)}
          style={{ background: 'none', border: 'none', color: '#c8a96e', fontSize: '1rem', cursor: 'pointer' }}>
          ← {step === 'review' ? 'Edit text' : 'Cancel'}
        </button>
        <span style={{ color: '#fff', fontWeight: 600 }}>Import Recipe</span>
        <div style={{ width: '60px' }} />
      </div>

      <div style={{ padding: '1.25rem 1rem', paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))' }}>
        {step === 'input' ? (
          <>
            <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: '1rem', lineHeight: 1.5 }}>
              Paste a recipe in any format — from a website, photo, notes app, or just type it out. We'll parse it for you.
            </p>
            <textarea
              value={text}
              onChange={e => setText(e.target.value)}
              rows={16}
              placeholder={`Chicken Tikka Masala\n\nServes 4 | Prep 20 min\n\nIngredients:\n- 500g chicken breast\n- 1 cup yogurt\n...\n\nInstructions:\n1. Marinate chicken...\n2. Cook in pan...`}
              style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
            />
            <button onClick={handleParse} disabled={!text.trim()}
              style={{
                width: '100%', marginTop: '1rem', padding: '0.9rem',
                background: text.trim() ? '#c8a96e' : '#1e1e1e',
                color: text.trim() ? '#121212' : '#555',
                border: 'none', borderRadius: '10px', fontSize: '1rem', fontWeight: 600,
                cursor: text.trim() ? 'pointer' : 'not-allowed',
              }}>
              Parse Recipe →
            </button>
          </>
        ) : parsed ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <p style={{ color: '#888', fontSize: '0.85rem', margin: 0 }}>Review and edit before saving:</p>

            <div>
              <label style={{ color: '#888', fontSize: '0.8rem', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Title</label>
              <input value={parsed.title} onChange={e => setParsed(p => ({ ...p, title: e.target.value }))} style={inputStyle} />
            </div>

            <div>
              <label style={{ color: '#888', fontSize: '0.8rem', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Recipe Book</label>
              <select value={bookId} onChange={e => setBookId(e.target.value)} style={inputStyle}>
                {books.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>

            {parsed.description && (
              <div>
                <label style={{ color: '#888', fontSize: '0.8rem', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Description</label>
                <textarea value={parsed.description} onChange={e => setParsed(p => ({ ...p, description: e.target.value }))} rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ color: '#888', fontSize: '0.8rem', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Prep (min)</label>
                <input type="number" value={parsed.prep_time_minutes ?? ''} onChange={e => setParsed(p => ({ ...p, prep_time_minutes: e.target.value ? parseInt(e.target.value) : null }))} style={inputStyle} />
              </div>
              <div>
                <label style={{ color: '#888', fontSize: '0.8rem', display: 'block', marginBottom: '0.35rem', textTransform: 'uppercase' }}>Servings</label>
                <input type="number" value={parsed.servings ?? ''} onChange={e => setParsed(p => ({ ...p, servings: e.target.value ? parseInt(e.target.value) : null }))} style={inputStyle} />
              </div>
            </div>

            {parsed.ingredients.length > 0 && (
              <div>
                <label style={{ color: '#888', fontSize: '0.8rem', display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Ingredients ({parsed.ingredients.length})</label>
                {parsed.ingredients.map((ing, i) => (
                  <div key={i} style={{ padding: '0.4rem 0', borderBottom: '1px solid #1e1e1e', color: '#ccc', fontSize: '0.9rem' }}>
                    {ing.quantity} {ing.unit} {ing.name}
                  </div>
                ))}
              </div>
            )}

            {parsed.instructions.length > 0 && (
              <div>
                <label style={{ color: '#888', fontSize: '0.8rem', display: 'block', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Instructions ({parsed.instructions.length} steps)</label>
                {parsed.instructions.map((ins, i) => (
                  <div key={i} style={{ display: 'flex', gap: '0.5rem', padding: '0.4rem 0', borderBottom: '1px solid #1e1e1e' }}>
                    <span style={{ color: '#c8a96e', fontWeight: 700, fontSize: '0.8rem', minWidth: '18px' }}>{i + 1}</span>
                    <p style={{ color: '#ccc', margin: 0, fontSize: '0.9rem', lineHeight: 1.5 }}>{ins}</p>
                  </div>
                ))}
              </div>
            )}

            <button onClick={handleSave} disabled={saving}
              style={{ width: '100%', padding: '0.9rem', background: saving ? '#333' : '#c8a96e', color: saving ? '#888' : '#121212', border: 'none', borderRadius: '10px', fontSize: '1rem', fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer' }}>
              {saving ? 'Saving…' : 'Save & Edit Details →'}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
