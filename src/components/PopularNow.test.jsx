import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'

// apiKey is read from import.meta.env at module load time, so each test
// stubs the env var and re-imports the module fresh to control which
// code path (missing key vs. successful fetch) actually runs.
describe('PopularNow', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.unstubAllEnvs()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('shows an error message when no API key is configured', async () => {
    vi.stubEnv('VITE_KICKSDB_API_KEY', '')
    const { default: PopularNow } = await import('./PopularNow')
    render(<PopularNow />)
    expect(screen.getByText(/Set VITE_KICKSDB_API_KEY/i)).toBeInTheDocument()
  })

  it('renders sneaker cards linking out to StockX after a successful fetch', async () => {
    vi.stubEnv('VITE_KICKSDB_API_KEY', 'test-key')
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: [
          {
            id: '1',
            title: 'Air Jordan 1',
            category: 'Chicago',
            avg_price: 200,
            image: 'https://example.com/aj1.jpg',
            link: 'https://stockx.com/air-jordan-1',
          },
        ],
      }),
    })

    const { default: PopularNow } = await import('./PopularNow')
    render(<PopularNow />)

    const heading = await screen.findByText('Air Jordan 1')
    expect(heading.closest('a')).toHaveAttribute('href', 'https://stockx.com/air-jordan-1')
    expect(screen.getByText('$200')).toBeInTheDocument()
  })

  it('shows "Price unavailable" instead of $0 when the API has no price data', async () => {
    vi.stubEnv('VITE_KICKSDB_API_KEY', 'test-key')
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: [
          {
            id: '2',
            title: 'Air Jordan 1 Birch (GS)',
            avg_price: null,
            min_price: null,
            image: 'https://example.com/aj1b.jpg',
            link: 'https://stockx.com/x',
          },
        ],
      }),
    })

    const { default: PopularNow } = await import('./PopularNow')
    render(<PopularNow />)

    await waitFor(() => expect(screen.getByText('Price unavailable')).toBeInTheDocument())
  })

  it('shows an error message when the fetch fails', async () => {
    vi.stubEnv('VITE_KICKSDB_API_KEY', 'test-key')
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: false, status: 500 })

    const { default: PopularNow } = await import('./PopularNow')
    render(<PopularNow />)

    await waitFor(() =>
      expect(screen.getByText(/Could not load live sneaker data/i)).toBeInTheDocument()
    )
  })
})
