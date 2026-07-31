import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('App routing', () => {
  beforeEach(() => {
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ data: [] }) })
    window.location.hash = ''
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders the home route by default', () => {
    render(<App />)
    expect(screen.getByText('Airness Collections')).toBeInTheDocument()
  })

  it('navigates to the gallery route when View Gallery is clicked', () => {
    render(<App />)
    fireEvent.click(screen.getByText('View Gallery'))
    expect(screen.getByText('Jordan Gallery')).toBeInTheDocument()
    expect(window.location.hash).toBe('#gallery')
  })

  it('navigates back home from the gallery route', () => {
    render(<App />)
    fireEvent.click(screen.getByText('View Gallery'))
    fireEvent.click(screen.getByText('Back'))
    expect(screen.getByText('Airness Collections')).toBeInTheDocument()
  })
})
