// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, it } from 'vitest'
import { App } from './App'

it('moves between screens with the bottom bar', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  )
  fireEvent.click(screen.getByRole('link', { name: 'Stock' }))
  expect(screen.getByRole('heading').textContent).toBe('Stock')
})
