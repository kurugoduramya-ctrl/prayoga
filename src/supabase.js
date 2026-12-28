import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// Loads the FAQ cards from Supabase. Throws if it isn't set up or can't connect.
export async function loadFaqs() {
  if (!url || !key) throw new Error('Supabase settings are missing from .env.local')
  const { data, error } = await createClient(url, key)
    .from('faqs')
    .select('question, answer')
    .order('sort_order')
  if (error) throw error
  if (data.length === 0) throw new Error('The faqs table is empty')
  return data
}
