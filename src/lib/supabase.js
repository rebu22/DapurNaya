import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(url && key)

// Key yang dipakai di frontend adalah Publishable/Anon key (aman untuk browser
// selama RLS aktif). Secret/service_role key TIDAK PERNAH ditaruh di sini.
export const supabase = isSupabaseConfigured ? createClient(url, key) : null

const STORAGE_MARKER = '/storage/v1/object/public/images/'

// Hapus file dari bucket "images" berdasarkan URL publiknya.
// URL eksternal (Unsplash, dll) diabaikan.
export async function removeStorageImage(publicUrl) {
  if (!supabase || !publicUrl) return
  const idx = publicUrl.indexOf(STORAGE_MARKER)
  if (idx === -1) return
  const path = decodeURIComponent(publicUrl.slice(idx + STORAGE_MARKER.length).split('?')[0])
  if (path) await supabase.storage.from('images').remove([path])
}
