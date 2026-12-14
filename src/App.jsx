import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import Auth from './components/Auth'
import RecipeList from './components/RecipeList'
import RecipeDetail from './components/RecipeDetail'
import AddEditRecipe from './components/AddEditRecipe'
import RecipeImport from './components/RecipeImport'
import RecipeBooks from './components/RecipeBooks'
import Settings from './components/Settings'
import Logo from './components/Logo'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div style={{ background: '#121212', minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Logo size={28} style={{ color: '#444' }} />
    </div>
  )
  if (!user) return <Navigate to="/auth" replace />
  return children
}

function AppRoutes() {
  const { user, loading } = useAuth()
  if (loading) return null

  return (
    <Routes>
      <Route path="/auth" element={user ? <Navigate to="/" replace /> : <Auth />} />
      <Route path="/" element={<ProtectedRoute><RecipeList /></ProtectedRoute>} />
      <Route path="/favorites" element={<ProtectedRoute><RecipeList favoritesOnly /></ProtectedRoute>} />
      <Route path="/recipe/new" element={<ProtectedRoute><AddEditRecipe /></ProtectedRoute>} />
      <Route path="/recipe/:id" element={<ProtectedRoute><RecipeDetail /></ProtectedRoute>} />
      <Route path="/recipe/:id/edit" element={<ProtectedRoute><AddEditRecipe /></ProtectedRoute>} />
      <Route path="/import" element={<ProtectedRoute><RecipeImport /></ProtectedRoute>} />
      <Route path="/books" element={<ProtectedRoute><RecipeBooks /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
