export type Theme = 'system' | 'light' | 'dark'

const KEY = 'theme'
const darkQuery = () => window.matchMedia?.('(prefers-color-scheme: dark)')

export function getTheme(): Theme {
  const saved = localStorage.getItem(KEY)
  return saved === 'light' || saved === 'dark' ? saved : 'system'
}

function apply() {
  const theme = getTheme()
  const dark = theme === 'dark' || (theme === 'system' && darkQuery()?.matches)
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', dark ? '#0e0e0e' : '#ffffff')
}

export function setTheme(theme: Theme) {
  localStorage.setItem(KEY, theme)
  apply()
}

export function startTheme() {
  apply()
  darkQuery()?.addEventListener('change', apply)
}
