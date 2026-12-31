import { useState, type FormEvent } from 'react'
import { authenticate, type Mode } from '../features/auth/auth'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Screen } from '../ui/Screen'

const text = {
  login: { title: 'Log in', action: 'Log in' },
  signup: { title: 'Create account', action: 'Sign up' },
  forgot: { title: 'Reset password', action: 'Send reset link' },
}

export function LoginPage() {
  const [mode, setMode] = useState<Mode>('login')
  const [message, setMessage] = useState<string>()
  const [busy, setBusy] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setBusy(true)
    setMessage(
      await authenticate(
        mode,
        String(form.get('email')),
        String(form.get('password') ?? ''),
      ),
    )
    setBusy(false)
  }

  function change(next: Mode) {
    setMode(next)
    setMessage(undefined)
  }

  return (
    <Screen title={text[mode].title}>
      <form className="space-y-4" onSubmit={submit}>
        <Input label="Email" name="email" type="email" required />
        {mode !== 'forgot' && (
          <Input
            label="Password"
            name="password"
            type="password"
            minLength={8}
            required
          />
        )}
        {message && <p role="alert">{message}</p>}
        <Button type="submit" disabled={busy}>
          {text[mode].action}
        </Button>
      </form>
      <Button
        variant="secondary"
        onClick={() => change(mode === 'login' ? 'signup' : 'login')}
      >
        {mode === 'login' ? 'Create an account' : 'Back to log in'}
      </Button>
      {mode === 'login' && (
        <Button variant="secondary" onClick={() => change('forgot')}>
          Forgot password?
        </Button>
      )}
    </Screen>
  )
}
