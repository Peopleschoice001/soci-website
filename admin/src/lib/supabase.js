import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// ── Auth ─────────────────────────────────────────────────────
export const signIn = (email, password) =>
  supabase.auth.signInWithPassword({ email, password })

export const signOut = () => supabase.auth.signOut()

export const getSession = () => supabase.auth.getSession()

// ── Settings ─────────────────────────────────────────────────
export async function getAllSettings() {
  const { data } = await supabase.from('site_settings').select('key,value')
  return Object.fromEntries((data || []).map(r => [r.key, r.value]))
}

export async function saveSetting(key, value) {
  return supabase.from('site_settings').upsert({ key, value }, { onConflict: 'key' })
}

export async function saveSettings(obj) {
  const rows = Object.entries(obj).map(([key, value]) => ({ key, value }))
  return supabase.from('site_settings').upsert(rows, { onConflict: 'key' })
}

// ── Impact Stats ─────────────────────────────────────────────
export const getStats    = () => supabase.from('impact_stats').select('*').order('sort_order')
export const saveStat    = (row) => supabase.from('impact_stats').upsert(row)
export const deleteStat  = (id)  => supabase.from('impact_stats').delete().eq('id', id)

// ── Programs ─────────────────────────────────────────────────
export const getPrograms    = () => supabase.from('programs').select('*').order('sort_order')
export const saveProgram    = (row) => supabase.from('programs').upsert(row)
export const deleteProgram  = (id)  => supabase.from('programs').delete().eq('id', id)

// ── Team ─────────────────────────────────────────────────────
export const getTeam        = () => supabase.from('team_members').select('*').order('sort_order')
export const saveMember     = (row) => supabase.from('team_members').upsert(row)
export const deleteMember   = (id)  => supabase.from('team_members').delete().eq('id', id)

// ── News ─────────────────────────────────────────────────────
export const getNews        = () => supabase.from('news_articles').select('*').order('created_at', { ascending: false })
export const saveArticle    = (row) => supabase.from('news_articles').upsert(row)
export const deleteArticle  = (id)  => supabase.from('news_articles').delete().eq('id', id)

// ── Testimonials ─────────────────────────────────────────────
export const getTestimonials   = () => supabase.from('testimonials').select('*').order('sort_order')
export const saveTestimonial   = (row) => supabase.from('testimonials').upsert(row)
export const deleteTestimonial = (id)  => supabase.from('testimonials').delete().eq('id', id)

// ── Partners ─────────────────────────────────────────────────
export const getPartners    = () => supabase.from('partners').select('*').order('sort_order')
export const savePartner    = (row) => supabase.from('partners').upsert(row)
export const deletePartner  = (id)  => supabase.from('partners').delete().eq('id', id)

// ── Gallery / Image Upload ────────────────────────────────────
export async function uploadImage(file, folder = 'general') {
  const ext  = file.name.split('.').pop()
  const path = `${folder}/${Date.now()}.${ext}`
  const { data, error } = await supabase.storage.from('Images').upload(path, file, { upsert: true })
  if (error) throw error
  const { data: urlData } = supabase.storage.from('Images').getPublicUrl(path)
  return urlData.publicUrl
}

export const getGallery     = () => supabase.from('gallery_images').select('*').order('sort_order')
export const saveGalleryItem = (row) => supabase.from('gallery_images').upsert(row)
export const deleteGalleryItem = (id) => supabase.from('gallery_images').delete().eq('id', id)
