import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

const empty = {
  title: '', description: '', notes: '', prep_time_minutes: '',
  cook_method: '', protein_source: '', servings: '',
  category: '', flavor_profile: '', image_url: '',
}

export default function AddEditRecipe() {
  const { id } = useParams()
  const isNew = !id || id === 'new'
  const navigate = useNavigate()
  const { user } = useAuth()
  const fileRef = useRef()

  const [form, setForm] = useState(empty)
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '', unit: '' }])
  const [instructions, setInstructions] = useState([{ content: '' }])
  const [books, setBooks] = useState([])
  const [bookId, setBookId] = useState('')
  const [loading, setLoading] = useState(!isNew)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    loadBooks()
    if (!isNew) loadRecipe()
  }, [id])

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
    if (!bookId && all.length > 0) setBookId(all[0].id)
  }

  async function loadRecipe() {
    const [{ data: r }, { data: ing }, { data: ins }] = await Promise.all([
      supabase.from('recipes').select('*').eq('id', id).single(),
      supabase.from('ingredients').select('*').eq('recipe_id', id).order('sort_order'),
      supabase.from('instructions').select('*').eq('recipe_id', id).order('step_number'),
    ])
    if (r) {
      setForm({
        title: r.title ?? '',
        description: r.description ?? '',
        notes: r.notes ?? '',
        prep_time_minutes: r.prep_time_minutes ?? '',
        cook_method: r.cook_method ?? '',
        protein_source: r.protein_source ?? '',
        servings: r.servings ?? '',
        category: r.category ?? '',
        flavor_profile: r.flavor_profile ?? '',
        image_url: r.image_url ?? '',
      })
      setBookId(r.book_id)
      setIngredients(ing?.length ? ing.map(i => ({ id: i.id, name: i.name, quantity: i.quantity ?? '', unit: i.unit ?? '' })) : [{ name: '', quantity: '', unit: '' }])
      setInstructions(ins?.length ? ins.map(i => ({ id: i.id, content: i.content })) : [{ content: '' }])
    }
    setLoading(false)
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const ext = file.name.split('.').pop()
    const path = `${user.id}/${Date.now()}.${ext}`
    const { error } = await supabase.storage.from('recipe-images').upload(path, file)
    if (!error) {
      const { data } = supabase.storage.from('recipe-images').getPublicUrl(path)
      setForm(f => ({ ...f, image_url: data.publicUrl }))
    }
    setUploading(false)
  }

  async function handleSave() {
    if (!form.title.trim()) return alert('Title is required')
    if (!bookId) return alert('Select a recipe book')
    setSaving(true)

    const payload = {
      ...form,
      book_id: bookId,
      prep_time_minutes: form.prep_time_minutes ? parseInt(form.prep_time_minutes) : null,
      servings: form.servings ? parseInt(form.servings) : null,
      cook_method: form.cook_method || null,
      category: form.category || null,
      flavor_profile: form.flavor_profile || null,
      protein_source: form.protein_source || null,
      image_url: form.image_url || null,
      updated_at: new Date().toISOString(),
    }

    let recipeId = id
    if (isNew) {
      const { data, error } = await supabase.from('recipes').insert({ ...payload, is_archived: false, is_favorite: false }).select().single()
      if (error) { alert('Error saving recipe'); setSaving(false); return }
      recipeId = data.id
    } else {
      await supabase.from('recipes').update(payload).eq('id', id)
    }

    // Save ingredients
    await supabase.from('ingredients').delete().eq('recipe_id', recipeId)
    const ingRows = ingredients.filter(i => i.name.trim()).map((i, idx) => ({
      recipe_id: recipeId, name: i.name.trim(), quantity: i.quantity || null, unit: i.unit || null, sort_order: idx,
    }))
    if (ingRows.length > 0) await supabase.from('ingredients').insert(ingRows)

    // Save instructions
    await supabase.from('instructions').delete().eq('recipe_id', recipeId)
    const insRows = instructions.filter(i => i.content.trim()).map((i, idx) => ({
      recipe_id: recipeId, step_number: idx + 1, content: i.content.trim(),
    }))
    if (insRows.length > 0) await supabase.from('instructions').insert(insRows)

    navigate(`/recipe/${recipeId}`)
  }

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  if (loading) return <div style={{ background: '#121212', minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: '#555' }}>Loading…</p></div>

  const inputStyle = {
    width: '100%', padding: '0.75rem', background: '#1e1e1e', border: '1px solid #2a2a2a',
    borderRadius: '8px', color: '#fff', fontSize: '0.95rem', boxSizing: 'border-box', outline: 'none',
  }
  const selectStyle = { ...inputStyle }
  const labelStyle = { color: '#888', fontSize: '0.8rem', marginBottom: '0.35rem', display: 'block', textTransform: 'uppercase', letterSpacing: '0.04em' }

  return (
    <div style={{ background: '#121212', minHeight: '100dvh' }}>
      {/* Header */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(18,18,18,0.95)', backdropFilter: 'blur(10px)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.75rem 1rem', paddingTop: 'calc(0.75rem + env(safe-area-inset-top))',
        borderBottom: '1px solid #222',
      }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: '#c8a96e', fontSize: '1rem', cursor: 'pointer' }}>← Cancel</button>
        <span style={{ color: '#fff', fontWeight: 600 }}>{isNew ? 'New Recipe' : 'Edit Recipe'}</span>
        <button onClick={handleSave} disabled={saving}
          style={{ background: saving ? '#333' : '#c8a96e', border: 'none', color: saving ? '#888' : '#121212', padding: '0.4rem 0.9rem', borderRadius: '8px', fontWeight: 600, cursor: saving ? 'not-allowed' : 'pointer', fontSize: '0.9rem' }}>
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>

      <div style={{ padding: '1.25rem 1rem', paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

        {/* Book selector */}
        <div>
          <label style={labelStyle}>Recipe Book</label>
          <select value={bookId} onChange={e => setBookId(e.target.value)} style={selectStyle}>
            {books.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>

        {/* Title */}
        <div>
          <label style={labelStyle}>Title *</label>
          <input value={form.title} onChange={set('title')} placeholder="Recipe name" style={inputStyle} />
        </div>

        {/* Image */}
        <div>
          <label style={labelStyle}>Photo</label>
          {form.image_url && <img src={form.image_url} alt="preview" style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '8px', marginBottom: '0.5rem' }} />}
          <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={handleImageUpload} style={{ display: 'none' }} />
          <button onClick={() => fileRef.current.click()} disabled={uploading}
            style={{ background: '#1e1e1e', border: '1px dashed #333', color: '#888', padding: '0.65rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem', width: '100%' }}>
            {uploading ? 'Uploading…' : form.image_url ? '📷 Replace photo' : '📷 Add photo'}
          </button>
        </div>

        {/* Description */}
        <div>
          <label style={labelStyle}>Description</label>
          <textarea value={form.description} onChange={set('description')} rows={3} placeholder="Brief description…" style={{ ...inputStyle, resize: 'vertical' }} />
        </div>

        {/* Row: category + flavor */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <div>
            <label style={labelStyle}>Category</label>
            <select value={form.category} onChange={set('category')} style={selectStyle}>
              <option value="">None</option>
              {['main', 'side', 'snack', 'drink', 'sauce'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Flavor</label>
            <select value={form.flavor_profile} onChange={set('flavor_profile')} style={selectStyle}>
              <option value="">None</option>
              <option value="sweet">Sweet</option>
              <option value="savory">Savory</option>
            </select>
          </div>
        </div>

        {/* Row: cook method + protein */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <div>
            <label style={labelStyle}>Cook Method</label>
            <select value={form.cook_method} onChange={set('cook_method')} style={selectStyle}>
              <option value="">None</option>
              <option value="oven">🔥 Oven</option>
              <option value="grill">🔥 Grill</option>
              <option value="stove">🍳 Stove</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Protein</label>
            <input value={form.protein_source} onChange={set('protein_source')} placeholder="e.g. chicken" style={inputStyle} />
          </div>
        </div>

        {/* Row: prep time + servings */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          <div>
            <label style={labelStyle}>Prep Time (min)</label>
            <input type="number" value={form.prep_time_minutes} onChange={set('prep_time_minutes')} placeholder="30" style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>Servings</label>
            <input type="number" value={form.servings} onChange={set('servings')} placeholder="4" style={inputStyle} />
          </div>
        </div>

        {/* Ingredients */}
        <div>
          <label style={labelStyle}>Ingredients</label>
          {ingredients.map((ing, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '70px 70px 1fr 32px', gap: '0.4rem', marginBottom: '0.4rem' }}>
              <input value={ing.quantity} onChange={e => setIngredients(arr => arr.map((a, j) => j === i ? { ...a, quantity: e.target.value } : a))}
                placeholder="Qty" style={{ ...inputStyle, padding: '0.6rem' }} />
              <input value={ing.unit} onChange={e => setIngredients(arr => arr.map((a, j) => j === i ? { ...a, unit: e.target.value } : a))}
                placeholder="Unit" style={{ ...inputStyle, padding: '0.6rem' }} />
              <input value={ing.name} onChange={e => setIngredients(arr => arr.map((a, j) => j === i ? { ...a, name: e.target.value } : a))}
                placeholder="Ingredient" style={{ ...inputStyle, padding: '0.6rem' }} />
              <button onClick={() => setIngredients(arr => arr.filter((_, j) => j !== i))}
                style={{ background: '#2a1a1a', border: 'none', color: '#e09090', borderRadius: '6px', cursor: 'pointer', fontSize: '0.9rem' }}>×</button>
            </div>
          ))}
          <button onClick={() => setIngredients(arr => [...arr, { name: '', quantity: '', unit: '' }])}
            style={{ background: 'none', border: '1px dashed #333', color: '#666', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', width: '100%', marginTop: '0.25rem' }}>
            + Add ingredient
          </button>
        </div>

        {/* Instructions */}
        <div>
          <label style={labelStyle}>Instructions</label>
          {instructions.map((ins, i) => (
            <div key={i} style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.4rem', alignItems: 'flex-start' }}>
              <span style={{ color: '#c8a96e', fontWeight: 700, fontSize: '0.85rem', paddingTop: '0.7rem', minWidth: '18px' }}>{i + 1}</span>
              <textarea value={ins.content} onChange={e => setInstructions(arr => arr.map((a, j) => j === i ? { ...a, content: e.target.value } : a))}
                placeholder={`Step ${i + 1}`} rows={2}
                style={{ ...inputStyle, flex: 1, resize: 'vertical', padding: '0.6rem' }} />
              <button onClick={() => setInstructions(arr => arr.filter((_, j) => j !== i))}
                style={{ background: '#2a1a1a', border: 'none', color: '#e09090', borderRadius: '6px', cursor: 'pointer', fontSize: '0.9rem', padding: '0.5rem', marginTop: '0.1rem' }}>×</button>
            </div>
          ))}
          <button onClick={() => setInstructions(arr => [...arr, { content: '' }])}
            style={{ background: 'none', border: '1px dashed #333', color: '#666', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', width: '100%', marginTop: '0.25rem' }}>
            + Add step
          </button>
        </div>

        {/* Notes */}
        <div>
          <label style={labelStyle}>Notes</label>
          <textarea value={form.notes} onChange={set('notes')} rows={3} placeholder="Tips, substitutions, variations…" style={{ ...inputStyle, resize: 'vertical' }} />
        </div>

        {/* Import link */}
        <button onClick={() => navigate('/import')}
          style={{ background: 'none', border: '1px solid #2a2a2a', color: '#888', padding: '0.75rem', borderRadius: '10px', cursor: 'pointer', fontSize: '0.9rem' }}>
          📋 Import from text instead
        </button>
      </div>
    </div>
  )
}
