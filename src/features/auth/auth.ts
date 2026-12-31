import type { Session } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

// Registered at load, so the event from a reset link is not missed
let recovering = false
supabase?.auth.onAuthStateChange((event) => {
  if (event === 'PASSWORD_RECOVERY') recovering = true
  if (event === 'USER_UPDATED' || event === 'SIGNED_OUT') recovering = false
})

export function useAuth() {
  // session: undefined while loading, null when logged out
  const [state, setState] = useState<{
    session: Session | null | undefined
    recovering: boolean
  }>({ session: supabase ? undefined : null, recovering })

  useEffect(() => {
    const listener = supabase?.auth.onAuthStateChange((_event, session) =>
      setState({ session, recovering }),
    )
    return () => listener?.data.subscription.unsubscribe()
  }, [])

  return state
}

const NOT_CONNECTED = 'The app is not connected to Supabase yet.'

export type Mode = 'login' | 'signup' | 'forgot'

// Each action returns a message to show, or nothing on success
export async function authenticate(
  mode: Mode,
  email: string,
  password: string,
) {
  if (!supabase) return NOT_CONNECTED

  if (mode === 'forgot') {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    })
    return error?.message ?? 'Check your email for the reset link.'
  }

  if (mode === 'login') {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return error?.message
  }

  const { data, error } = await supabase.auth.signUp({ email, password })
  if (error) return error.message
  if (!data.session) return 'Check your email to confirm, then log in.'
}

export async function updatePassword(password: string) {
  if (!supabase) return NOT_CONNECTED
  const { error } = await supabase.auth.updateUser({ password })
  return error?.message
}

export const signOut = () => supabase?.auth.signOut()
