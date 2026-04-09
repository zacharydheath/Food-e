const METHOD_ICON = { oven: '🔥', grill: '🔥', stove: '🍳' }

const BADGE = {
  base: {
    display: 'inline-block',
    padding: '0.2rem 0.55rem',
    borderRadius: '20px',
    fontSize: '0.72rem',
    fontWeight: 600,
    letterSpacing: '0.02em',
    marginRight: '0.35rem',
    marginBottom: '0.25rem',
  },
  category: { background: '#2a2a2a', color: '#c8a96e', border: '1px solid #3a3a3a' },
  flavor: { background: '#1e2a1e', color: '#7ec87e', border: '1px solid #2a3a2a' },
  method: { background: '#1e1e2a', color: '#9090e0', border: '1px solid #2a2a3a' },
  protein: { background: '#2a1e1e', color: '#e09090', border: '1px solid #3a2a2a' },
}

export default function RecipeCard({ recipe, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: '#1a1a1a',
      borderRadius: '14px',
      overflow: 'hidden',
      cursor: 'pointer',
      border: '1px solid #2a2a2a',
      transition: 'border-color 0.15s',
    }}>
      {recipe.image_url && (
        <div style={{ width: '100%', height: '180px', overflow: 'hidden' }}>
          <img
            src={recipe.image_url}
            alt={recipe.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      )}
      <div style={{ padding: '0.85rem 1rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
          <h3 style={{ color: '#fff', margin: 0, fontSize: '1rem', fontWeight: 600, flex: 1, paddingRight: '0.5rem' }}>
            {recipe.title}
          </h3>
          {recipe.is_favorite && <span style={{ fontSize: '1rem', flexShrink: 0 }}>⭐</span>}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
          {recipe.category && <span style={{ ...BADGE.base, ...BADGE.category }}>{recipe.category}</span>}
          {recipe.flavor_profile && <span style={{ ...BADGE.base, ...BADGE.flavor }}>{recipe.flavor_profile}</span>}
          {recipe.cook_method && (
            <span style={{ ...BADGE.base, ...BADGE.method }}>
              {METHOD_ICON[recipe.cook_method]} {recipe.cook_method}
            </span>
          )}
          {recipe.protein_source && <span style={{ ...BADGE.base, ...BADGE.protein }}>{recipe.protein_source}</span>}
          {recipe.prep_time_minutes && (
            <span style={{ ...BADGE.base, background: '#1e1e1e', color: '#888', border: '1px solid #2a2a2a' }}>
              ⏱ {recipe.prep_time_minutes}m
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
