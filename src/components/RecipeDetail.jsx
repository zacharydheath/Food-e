import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const METHOD_ICON = { oven: '🔥', grill: '🔥', stove: '🍳' }

function scaleQty(qty, factor) {
  if (!qty) return qty
  const num = parseFloat(qty)
  if (isNaN(num)) return qty
  const scaled = num * factor
  // Clean up floating point
  const rounded = Math.round(scaled * 100) / 100
  return rounded % 1 === 0 ? String(rounded) : String(rounded)
}

const BADGE = {
  base: {
    display: 'inline-block',
    padding: '0.25rem 0.6rem',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: 600,
    marginRight: '0.4rem',
    marginBottom: '0.3rem',
  },
  category: { background: '#2a2a2a', color: '#c8a96e', border: '1px solid #3a3a3a' },
  flavor: { background: '#1e2a1e', color: '#7ec87e', border: '1px solid #2a3a2a' },
  method: { background: '#1e1e2a', color: '#9090e0', border: '1px solid #2a2a3a' },
  protein: { background: '#2a1e1e', color: '#e09090', border: '1px solid #3a2a2a' },
  prep: { background: '#1e1e1e', color: '#888', border: '1px solid #2a2a2a' },
}

export default function RecipeDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [recipe, setRecipe] = useState(null)
  const [ingredients, setIngredients] = useState([])
  const [instructions, setInstructions] = useState([])
  const [loading, setLoading] = useState(true)
  const [servings, setServings] = useState(1)
  const [originalServings, setOriginalServings] = useState(1)
  const [editingNotes, setEditingNotes] = useState(false)
  const [notes, setNotes] = useState('')
  const [madeToday, setMadeToday] = useState(false)

  useEffect(() => {
    loadRecipe()
  }, [id])

  async function loadRecipe() {
    const [{ data: r }, { data: ing }, { data: ins }] = await Promise.all([
      supabase.from('recipes').select('*').eq('id', id).single(),
      supabase.from('ingredients').select('*').eq('recipe_id', id).order('sort_order'),
      supabase.from('instructions').select('*').eq('recipe_id', id).order('step_number'),
    ])
    setRecipe(r)
    setIngredients(ing ?? [])
    setInstructions(ins ?? [])
    const s = r?.servings ?? 1
    setServings(s)
    setOriginalServings(s)
    setNotes(r?.notes ?? '')
    setLoading(false)
  }

  async function toggleFavorite() {
    const newVal = !recipe.is_favorite
    await supabase.from('recipes').update({ is_favorite: newVal }).eq('id', id)
    setRecipe(r => ({ ...r, is_favorite: newVal }))
  }

  async function saveNotes() {
    await supabase.from('recipes').update({ notes }).eq('id', id)
    setRecipe(r => ({ ...r, notes }))
    setEditingNotes(false)
  }

  async function markMadeToday() {
    const today = new Date().toISOString().split('T')[0]
    await supabase.from('recipes').update({ last_made: today }).eq('id', id)
    setMadeToday(true)
    setRecipe(r => ({ ...r, last_made: today }))
  }

  async function archiveRecipe() {
    if (!confirm('Archive this recipe? It will be hidden from your list.')) return
    await supabase.from('recipes').update({ is_archived: true }).eq('id', id)
    navigate(-1)
  }

  if (loading) return (
    <div style={{ background: '#121212', minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#555' }}>Loading…</p>
    </div>
  )

  if (!recipe) return (
    <div style={{ background: '#121212', minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#555' }}>Recipe not found</p>
    </div>
  )

  const scaleFactor = originalServings > 0 ? servings / originalServings : 1

  return (
    <div style={{ background: '#121212', minHeight: '100dvh', paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))' }}>
      {/* Header */}
      <div style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(18,18,18,0.95)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0.75rem 1rem',
        paddingTop: 'calc(0.75rem + env(safe-area-inset-top))',
        borderBottom: '1px solid #222',
      }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#c8a96e', fontSize: '1rem', cursor: 'pointer', padding: '0.25rem' }}>
          ← Back
        </button>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={() => navigate(`/recipe/${id}/edit`)} style={{ background: 'none', border: 'none', color: '#888', fontSize: '0.9rem', cursor: 'pointer' }}>Edit</button>
          <button onClick={toggleFavorite} style={{ background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer' }}>
            {recipe.is_favorite ? '⭐' : '☆'}
          </button>
        </div>
      </div>

      {/* Hero image */}
      {recipe.image_url && (
        <div style={{ width: '100%', height: '260px', overflow: 'hidden' }}>
          <img src={recipe.image_url} alt={recipe.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
      )}

      <div style={{ padding: '1.25rem 1rem' }}>
        {/* Title */}
        <h1 style={{ color: '#fff', fontSize: '1.6rem', fontWeight: 700, margin: '0 0 0.75rem' }}>{recipe.title}</h1>

        {/* Badges */}
        <div style={{ marginBottom: '1rem' }}>
          {recipe.category && <span style={{ ...BADGE.base, ...BADGE.category }}>{recipe.category}</span>}
          {recipe.flavor_profile && <span style={{ ...BADGE.base, ...BADGE.flavor }}>{recipe.flavor_profile}</span>}
          {recipe.cook_method && (
            <span style={{ ...BADGE.base, ...BADGE.method }}>
              {METHOD_ICON[recipe.cook_method]} {recipe.cook_method}
            </span>
          )}
          {recipe.protein_source && <span style={{ ...BADGE.base, ...BADGE.protein }}>{recipe.protein_source}</span>}
          {recipe.prep_time_minutes && <span style={{ ...BADGE.base, ...BADGE.prep }}>⏱ {recipe.prep_time_minutes}m</span>}
        </div>

        {/* Description */}
        {recipe.description && (
          <p style={{ color: '#bbb', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>{recipe.description}</p>
        )}

        {/* Servings scaler */}
        {recipe.servings && (
          <div style={{ background: '#1a1a1a', borderRadius: '10px', padding: '0.75rem 1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ color: '#888', fontSize: '0.9rem' }}>Servings</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button onClick={() => setServings(s => Math.max(1, s - 1))}
                style={{ background: '#2a2a2a', border: 'none', color: '#fff', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', fontSize: '1.1rem' }}>−</button>
              <span style={{ color: '#fff', fontWeight: 600, minWidth: '24px', textAlign: 'center' }}>{servings}</span>
              <button onClick={() => setServings(s => s + 1)}
                style={{ background: '#2a2a2a', border: 'none', color: '#fff', width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', fontSize: '1.1rem' }}>+</button>
            </div>
          </div>
        )}

        {/* Ingredients */}
        {ingredients.length > 0 && (
          <section style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ color: '#c8a96e', fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ingredients</h2>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {ingredients.map(ing => (
                <li key={ing.id} style={{ display: 'flex', gap: '0.5rem', padding: '0.45rem 0', borderBottom: '1px solid #1e1e1e', color: '#ddd', fontSize: '0.95rem' }}>
                  <span style={{ color: '#fff', fontWeight: 500, minWidth: '60px' }}>
                    {scaleQty(ing.quantity, scaleFactor)}{ing.unit ? ` ${ing.unit}` : ''}
                  </span>
                  <span>{ing.name}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Instructions */}
        {instructions.length > 0 && (
          <section style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ color: '#c8a96e', fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Instructions</h2>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {instructions.map((ins, i) => (
                <li key={ins.id} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.85rem' }}>
                  <span style={{ color: '#c8a96e', fontWeight: 700, fontSize: '0.85rem', minWidth: '22px', paddingTop: '0.15rem' }}>{i + 1}</span>
                  <p style={{ color: '#ccc', margin: 0, lineHeight: 1.6, fontSize: '0.95rem' }}>{ins.content}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Notes */}
        <section style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <h2 style={{ color: '#c8a96e', fontSize: '1rem', fontWeight: 600, margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Notes</h2>
            {!editingNotes && (
              <button onClick={() => setEditingNotes(true)}
                style={{ background: 'none', border: 'none', color: '#555', fontSize: '0.85rem', cursor: 'pointer' }}>Edit</button>
            )}
          </div>
          {editingNotes ? (
            <div>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                rows={4}
                style={{ width: '100%', background: '#1e1e1e', border: '1px solid #333', borderRadius: '8px', color: '#fff', padding: '0.75rem', fontSize: '0.9rem', boxSizing: 'border-box', resize: 'vertical', outline: 'none' }}
              />
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                <button onClick={saveNotes}
                  style={{ background: '#c8a96e', border: 'none', color: '#121212', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem' }}>Save</button>
                <button onClick={() => { setNotes(recipe.notes ?? ''); setEditingNotes(false) }}
                  style={{ background: '#2a2a2a', border: 'none', color: '#ccc', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem' }}>Cancel</button>
              </div>
            </div>
          ) : (
            <p style={{ color: notes ? '#bbb' : '#444', fontSize: '0.9rem', lineHeight: 1.6, margin: 0, cursor: 'pointer' }}
              onClick={() => setEditingNotes(true)}>
              {notes || 'Tap to add notes…'}
            </p>
          )}
        </section>

        {/* Last made */}
        {recipe.last_made && (
          <p style={{ color: '#555', fontSize: '0.8rem', marginBottom: '1rem' }}>
            Last made: {new Date(recipe.last_made).toLocaleDateString()}
          </p>
        )}

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.5rem' }}>
          <button
            onClick={markMadeToday}
            disabled={madeToday}
            style={{
              background: madeToday ? '#1a2a1a' : '#1e2a1e',
              border: `1px solid ${madeToday ? '#2a4a2a' : '#2a3a2a'}`,
              color: madeToday ? '#5a9a5a' : '#7ec87e',
              padding: '0.85rem',
              borderRadius: '10px',
              fontSize: '0.95rem',
              fontWeight: 600,
              cursor: madeToday ? 'not-allowed' : 'pointer',
            }}
          >
            {madeToday ? '✅ Marked as made today' : '✅ Made it today'}
          </button>
          <button
            onClick={archiveRecipe}
            style={{ background: 'none', border: '1px solid #2a2a2a', color: '#555', padding: '0.85rem', borderRadius: '10px', fontSize: '0.9rem', cursor: 'pointer' }}
          >
            Archive recipe
          </button>
        </div>
      </div>
    </div>
  )
}
