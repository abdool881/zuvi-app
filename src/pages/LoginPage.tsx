import { useState, type FormEvent } from 'react'
import { authenticate } from '../features/auth/auth'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Screen } from '../ui/Screen'

export function LoginPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [message, setMessage] = useState<string>()
  const [busy, setBusy] = useState(false)
  const login = mode === 'login'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setMessage(
      await authenticate(
        mode,
        String(form.get('email')),
        String(form.get('password')),
      ),
    )
    setBusy(false)
  }

  return (
    <Screen title={login ? 'Log in' : 'Create account'}>
      <form className="space-y-4" onSubmit={submit}>
        <Input label="Email" name="email" type="email" required />
        <Input
          label="Password"
          name="password"
          type="password"
          minLength={8}
          required
        />
        {message && <p role="alert">{message}</p>}
        <Button type="submit" disabled={busy}>
          {login ? 'Log in' : 'Sign up'}
        </Button>
      </form>
      <Button
        variant="secondary"
        onClick={() => setMode(login ? 'signup' : 'login')}
      >
        {login ? 'Create an account' : 'I already have an account'}
      </Button>
    </Screen>
  )
}
