import { createClient } from '@supabase/supabase-js'

// Replace these with your actual Supabase project values
// Found in: Supabase Dashboard → Settings → API
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error(
    'Missing Supabase environment variables.\n' +
    'Create a .env file in /public-site with:\n' +
    '  VITE_SUPABASE_URL=https://your-project.supabase.co\n' +
    '  VITE_SUPABASE_ANON_KEY=your-anon-key'
  )
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// ── Helpers ──────────────────────────────────────────────────

export async function getSetting(key) {
  const { data } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', key)
    .single()
  return data?.value ?? null
}

export async function getAllSettings() {
  const { data } = await supabase.from('site_settings').select('key,value')
  if (!data) return {}
  return Object.fromEntries(data.map(r => [r.key, r.value]))
}

export async function getImpactStats() {
  const { data } = await supabase
    .from('impact_stats')
    .select('*')
    .order('sort_order')
  return data ?? []
}

export async function getPrograms() {
  const { data } = await supabase
    .from('programs')
    .select('*')
    .eq('status', 'active')
    .order('sort_order')
  return data ?? []
}

export async function getTeamMembers() {
  const { data } = await supabase
    .from('team_members')
    .select('*')
    .eq('visible', true)
    .order('sort_order')
  return data ?? []
}

export async function getPublishedNews(limit = 3) {
  const { data } = await supabase
    .from('news_articles')
    .select('id,title,slug,excerpt,cover_image_url,category,published_at')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(limit)
  return data ?? []
}

export async function getTestimonials() {
  const { data } = await supabase
    .from('testimonials')
    .select('*')
    .eq('visible', true)
    .order('sort_order')
  return data ?? []
}

export async function getPartners() {
  const { data } = await supabase
    .from('partners')
    .select('*')
    .eq('visible', true)
    .order('sort_order')
  return data ?? []
}
