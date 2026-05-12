import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// دقت کن: اینجا ما supabase را می‌سازیم، نه اینکه از جای دیگری وارد کنیم
export const supabase = createClient(supabaseUrl, supabaseAnonKey)