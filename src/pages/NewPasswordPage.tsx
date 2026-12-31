import { useState, type FormEvent } from 'react'
import { updatePassword } from '../features/auth/auth'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Screen } from '../ui/Screen'

export function NewPasswordPage() {
  const [message, setMessage] = useState<string>()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setMessage(await updatePassword(String(form.get('password'))))
  }

  return (
    <Screen title="New password">
      <form className="space-y-4" onSubmit={submit}>
        <Input
          label="New password"
          name="password"
          type="password"
          minLength={8}
          required
        />
        {message && <p role="alert">{message}</p>}
        <Button type="submit">Save password</Button>
      </form>
    </Screen>
  )
}
