import { createClient } from '@supabase/supabase-js'

// Email-only sign-in: no password and no email is sent.
// Creates a one-time login token for the email (creating the user on first
// use) and returns it; the browser exchanges it for a session with verifyOtp.
// Anyone who knows an email address can sign in as that user, by design.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const email = String(req.body?.email ?? '').trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return res.status(400).json({ error: 'Enter a valid email address' })
  }

  const url = process.env.VITE_SUPABASE_URL?.trim().replace(/\s/g, '')
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim().replace(/\s/g, '')
  if (!url || !serviceKey) {
    return res.status(500).json({ error: 'Sign-in is not configured on the server' })
  }

  const admin = createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  })

  // For a new email this also creates the user.
  const { data, error } = await admin.auth.admin.generateLink({ type: 'magiclink', email })
  if (error || !data?.properties?.hashed_token) {
    return res.status(500).json({ error: error?.message ?? 'Could not sign in' })
  }

  res.status(200).json({ token_hash: data.properties.hashed_token })
}
