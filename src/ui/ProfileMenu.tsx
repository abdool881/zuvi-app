import { CircleUserRound, X } from 'lucide-react'
import { useRef } from 'react'
import { signOut } from '../features/auth/auth'
import { Button } from './Button'

const items = [
  'Settings',
  'Manage account',
  'Terms of use',
  'Privacy policy',
  'Support',
]

export function ProfileMenu() {
  const menu = useRef<HTMLDialogElement>(null)
  const close = () => menu.current?.close()

  return (
    <>
      <div className="rounded-full bg-surface">
        <Button
          variant="icon"
          aria-label="Open menu"
          onClick={() => menu.current?.showModal()}
        >
          <CircleUserRound size={22} aria-hidden />
        </Button>
      </div>
      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-72 rounded-r-card bg-page text-ink backdrop:bg-hero/60"
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <div className="min-h-full space-y-2 p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Profile</h2>
            <Button variant="icon" aria-label="Close menu" onClick={close}>
              <X size={20} aria-hidden />
            </Button>
          </div>
          <Button onClick={signOut}>Log out</Button>
          {items.map((item) => (
            <p
              key={item}
              className="flex min-h-11 items-center justify-between rounded-full bg-surface px-4"
            >
              {item}
              <span className="text-xs text-muted">Soon</span>
            </p>
          ))}
        </div>
      </dialog>
    </>
  )
}
