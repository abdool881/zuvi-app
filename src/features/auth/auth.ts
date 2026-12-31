import type { Session } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

export function useSession() {
  // undefined while loading, null when logged out
  const [session, setSession] = useState<Session | null | undefined>(
    supabase ? undefined : null,
  )

  useEffect(() => {
    const listener = supabase?.auth.onAuthStateChange((_event, next) =>
      setSession(next),
    )
    return () => listener?.data.subscription.unsubscribe()
  }, [])

  return session
}

export async function authenticate(
  mode: 'login' | 'signup',
  email: string,
  password: string,
) {
  if (!supabase) return 'The app is not connected to Supabase yet.'
  const credentials = { email, password }

  if (mode === 'login') {
    const { error } = await supabase.auth.signInWithPassword(credentials)
    return error?.message
  }

  const { data, error } = await supabase.auth.signUp(credentials)
  if (error) return error.message
  if (!data.session) return 'Check your email to confirm, then log in.'
}

export const signOut = () => supabase?.auth.signOut()
