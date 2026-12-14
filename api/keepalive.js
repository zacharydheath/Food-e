import { createClient } from '@supabase/supabase-js'

export default async function handler(req, res) {
  const url = process.env.VITE_SUPABASE_URL?.trim().replace(/\s/g, '')
  const key = process.env.VITE_SUPABASE_ANON_KEY?.trim().replace(/\s/g, '')

  const supabase = createClient(url, key)
  const { error } = await supabase.from('recipes').select('id').limit(1)

  if (error) {
    return res.status(500).json({ ok: false, error: error.message })
  }

  res.status(200).json({ ok: true })
}
