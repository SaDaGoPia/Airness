import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'

describe('JordanHero search', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.unstubAllEnvs()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('toggles the search panel open when the search icon is clicked', async () => {
    vi.stubEnv('VITE_KICKSDB_API_KEY', '')
    const { default: JordanHero } = await import('./JordanHero')
    render(<JordanHero />)

    expect(screen.queryByPlaceholderText('Search sneakers...')).not.toBeInTheDocument()
    fireEvent.click(screen.getByLabelText('Search'))
    expect(screen.getByPlaceholderText('Search sneakers...')).toBeInTheDocument()
  })

  it('shows a helpful message when searching without an API key configured', async () => {
    vi.stubEnv('VITE_KICKSDB_API_KEY', '')
    const { default: JordanHero } = await import('./JordanHero')
    render(<JordanHero />)

    fireEvent.click(screen.getByLabelText('Search'))
    fireEvent.change(screen.getByPlaceholderText('Search sneakers...'), { target: { value: 'jordan 1' } })
    fireEvent.submit(screen.getByPlaceholderText('Search sneakers...').closest('form'))

    expect(await screen.findByText(/Set VITE_KICKSDB_API_KEY/i)).toBeInTheDocument()
  })

  it('renders search results with prices after a successful search', async () => {
    vi.stubEnv('VITE_KICKSDB_API_KEY', 'test-key')
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: [
          { id: '1', title: 'Air Jordan 1 Grape (GS)', avg_price: 150, image: 'a.jpg', link: 'https://stockx.com/a' },
        ],
      }),
    })

    const { default: JordanHero } = await import('./JordanHero')
    render(<JordanHero />)

    fireEvent.click(screen.getByLabelText('Search'))
    fireEvent.change(screen.getByPlaceholderText('Search sneakers...'), { target: { value: 'jordan 1' } })
    fireEvent.submit(screen.getByPlaceholderText('Search sneakers...').closest('form'))

    await waitFor(() => expect(screen.getByText('Air Jordan 1 Grape (GS)')).toBeInTheDocument())
    expect(screen.getByText('$150')).toBeInTheDocument()
  })
})
