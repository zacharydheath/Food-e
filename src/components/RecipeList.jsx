import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import NavBar from './NavBar'
import RecipeCard from './RecipeCard'

const COOK_METHODS = ['oven', 'grill', 'stove']
const CATEGORIES = ['main', 'side', 'snack', 'drink', 'sauce']
const PREP_TIMES = [
  { label: 'Any', value: null },
  { label: '≤15m', value: 15 },
  { label: '≤30m', value: 30 },
  { label: '≤60m', value: 60 },
]

export default function RecipeList({ favoritesOnly = false }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterMethod, setFilterMethod] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [filterProtein, setFilterProtein] = useState('')
  const [filterPrepTime, setFilterPrepTime] = useState(null)
  const [proteins, setProteins] = useState([])

  const loadRecipes = useCallback(async () => {
    setLoading(true)

    // Get all book IDs the user belongs to
    const { data: memberRows } = await supabase
      .from('recipe_book_members')
      .select('book_id')
      .eq('user_id', user.id)

    const bookIds = memberRows?.map(r => r.book_id) ?? []

    // Also get books the user owns
    const { data: ownedBooks } = await supabase
      .from('recipe_books')
      .select('id')
      .eq('owner_id', user.id)

    const ownedIds = ownedBooks?.map(b => b.id) ?? []
    const allBookIds = [...new Set([...bookIds, ...ownedIds])]

    let query = supabase
      .from('recipes')
      .select('*')
      .eq('is_archived', false)
      .order('created_at', { ascending: false })

    if (allBookIds.length > 0) {
      query = query.in('book_id', allBookIds)
    } else {
      setRecipes([])
      setLoading(false)
      return
    }

    if (favoritesOnly) query = query.eq('is_favorite', true)
    if (filterMethod) query = query.eq('cook_method', filterMethod)
    if (filterCategory) query = query.eq('category', filterCategory)
    if (filterProtein) query = query.ilike('protein_source', `%${filterProtein}%`)
    if (filterPrepTime) query = query.lte('prep_time_minutes', filterPrepTime)

    const { data } = await query
    let results = data ?? []

    if (search.trim()) {
      const q = search.toLowerCase()
      // Keyword search on title/description
      const titleMatch = results.filter(r =>
        r.title?.toLowerCase().includes(q) ||
        r.description?.toLowerCase().includes(q)
      )
      // Ingredient search
      const titleIds = new Set(titleMatch.map(r => r.id))
      const remaining = results.filter(r => !titleIds.has(r.id))
      if (remaining.length > 0) {
        const { data: ingRows } = await supabase
          .from('ingredients')
          .select('recipe_id')
          .in('recipe_id', remaining.map(r => r.id))
          .ilike('name', `%${q}%`)
        const matchedIds = new Set(ingRows?.map(i => i.recipe_id) ?? [])
        results = [...titleMatch, ...remaining.filter(r => matchedIds.has(r.id))]
      } else {
        results = titleMatch
      }
    }

    setRecipes(results)
    const uniqueProteins = [...new Set(results.map(r => r.protein_source).filter(Boolean))]
    setProteins(uniqueProteins)
    setLoading(false)
  }, [user.id, favoritesOnly, filterMethod, filterCategory, filterProtein, filterPrepTime, search])

  useEffect(() => { loadRecipes() }, [loadRecipes])

  function handleShuffle() {
    if (recipes.length === 0) return
    const r = recipes[Math.floor(Math.random() * recipes.length)]
    navigate(`/recipe/${r.id}`)
  }

  const chipStyle = (active) => ({
    padding: '0.3rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.78rem',
    fontWeight: 500,
    border: `1px solid ${active ? '#c8a96e' : '#333'}`,
    background: active ? '#2a2010' : '#1a1a1a',
    color: active ? '#c8a96e' : '#888',
    cursor: 'pointer',
    flexShrink: 0,
    whiteSpace: 'nowrap',
  })

  return (
    <div style={{ background: '#121212', minHeight: '100dvh' }}>
      <NavBar onShuffle={handleShuffle} />

      <div style={{ paddingTop: 'calc(56px + env(safe-area-inset-top))', paddingBottom: '5rem' }}>
        {/* Search */}
        <div style={{ padding: '1rem 1rem 0.5rem' }}>
          <input
            type="search"
            placeholder="Search recipes or ingredients…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              background: '#1e1e1e',
              border: '1px solid #2a2a2a',
              borderRadius: '10px',
              color: '#fff',
              fontSize: '0.95rem',
              boxSizing: 'border-box',
              outline: 'none',
            }}
          />
        </div>

        {/* Filter chips */}
        <div style={{ overflowX: 'auto', padding: '0.5rem 1rem', display: 'flex', gap: '0.5rem', scrollbarWidth: 'none' }}>
          {CATEGORIES.map(c => (
            <button key={c} style={chipStyle(filterCategory === c)}
              onClick={() => setFilterCategory(filterCategory === c ? '' : c)}>
              {c}
            </button>
          ))}
        </div>
        <div style={{ overflowX: 'auto', padding: '0 1rem 0.5rem', display: 'flex', gap: '0.5rem', scrollbarWidth: 'none' }}>
          {COOK_METHODS.map(m => (
            <button key={m} style={chipStyle(filterMethod === m)}
              onClick={() => setFilterMethod(filterMethod === m ? '' : m)}>
              {m === 'stove' ? '🍳' : '🔥'} {m}
            </button>
          ))}
          {PREP_TIMES.slice(1).map(t => (
            <button key={t.value} style={chipStyle(filterPrepTime === t.value)}
              onClick={() => setFilterPrepTime(filterPrepTime === t.value ? null : t.value)}>
              {t.label}
            </button>
          ))}
          {proteins.map(p => (
            <button key={p} style={chipStyle(filterProtein === p)}
              onClick={() => setFilterProtein(filterProtein === p ? '' : p)}>
              {p}
            </button>
          ))}
        </div>

        {/* Recipe grid */}
        <div style={{ padding: '0.5rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {loading ? (
            <p style={{ color: '#555', textAlign: 'center', padding: '3rem 0' }}>Loading…</p>
          ) : recipes.length === 0 ? (
            <p style={{ color: '#555', textAlign: 'center', padding: '3rem 0' }}>
              {search || filterMethod || filterCategory || filterProtein || filterPrepTime
                ? 'No recipes match your filters'
                : favoritesOnly ? 'No favorites yet' : 'No recipes yet — add one!'}
            </p>
          ) : (
            recipes.map(r => (
              <RecipeCard key={r.id} recipe={r} onClick={() => navigate(`/recipe/${r.id}`)} />
            ))
          )}
        </div>
      </div>

      {/* FAB */}
      {!favoritesOnly && (
        <button
          onClick={() => navigate('/recipe/new')}
          style={{
            position: 'fixed',
            bottom: 'calc(1.5rem + env(safe-area-inset-bottom))',
            right: '1.5rem',
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: '#c8a96e',
            color: '#121212',
            fontSize: '1.6rem',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
          }}
        >
          +
        </button>
      )}
    </div>
  )
}
