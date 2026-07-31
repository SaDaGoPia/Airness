import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'

describe('NewArrivals', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.unstubAllEnvs()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('shows an error message when no API key is configured', async () => {
    vi.stubEnv('VITE_KICKSDB_API_KEY', '')
    const { default: NewArrivals } = await import('./NewArrivals')
    render(<NewArrivals />)
    expect(screen.getByText(/Set VITE_KICKSDB_API_KEY/i)).toBeInTheDocument()
  })

  it('puts the item with the newest created_at in the hero spotlight, not the rail', async () => {
    vi.stubEnv('VITE_KICKSDB_API_KEY', 'test-key')
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: [
          {
            id: '1',
            title: 'Older Release',
            avg_price: 100,
            image: 'a.jpg',
            link: 'https://stockx.com/a',
            created_at: '2020-01-01T00:00:00Z',
          },
          {
            id: '2',
            title: 'Newest Release',
            avg_price: 300,
            image: 'b.jpg',
            link: 'https://stockx.com/b',
            created_at: '2026-01-01T00:00:00Z',
          },
        ],
      }),
    })

    const { default: NewArrivals } = await import('./NewArrivals')
    render(<NewArrivals />)

    await waitFor(() => expect(screen.getByText('Newest Release')).toBeInTheDocument())

    const heroHeading = document.querySelector('.spotlight-hero-info h3')
    expect(heroHeading).toHaveTextContent('Newest Release')
    expect(screen.getByText('View on StockX')).toBeInTheDocument()
    expect(screen.getByText('Older Release')).toBeInTheDocument()
  })
})
