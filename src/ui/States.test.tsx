// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { ErrorState, Loading } from './States'

it('shows loading and lets the user retry an error', () => {
  const retry = vi.fn()
  render(
    <>
      <Loading />
      <ErrorState onRetry={retry} />
    </>,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(retry).toHaveBeenCalledOnce()
  expect(screen.getByRole('status').textContent).toBe('Loading…')
})
