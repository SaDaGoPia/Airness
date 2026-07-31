import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'

describe('Gallery', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.unstubAllEnvs()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('always renders the base Jordan logo image, even without a Pexels key', async () => {
    vi.stubEnv('VITE_PEXELS_API_KEY', '')
    const { default: Gallery } = await import('./Gallery')
    render(<Gallery />)
    expect(screen.getByAltText('Jumpman')).toBeInTheDocument()
    expect(screen.getByText(/Set VITE_PEXELS_API_KEY/i)).toBeInTheDocument()
  })

  it('renders fetched photos with photographer credit after a successful fetch', async () => {
    vi.stubEnv('VITE_PEXELS_API_KEY', 'test-key')
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        photos: [
          {
            src: { medium: 'https://example.com/a.jpg' },
            alt: 'Sneaker photo',
            photographer: 'Jane Doe',
            photographer_url: 'https://example.com/jane',
          },
        ],
      }),
    })

    const { default: Gallery } = await import('./Gallery')
    render(<Gallery />)

    await waitFor(() => expect(screen.getByText('Photo by Jane Doe')).toBeInTheDocument())
    expect(screen.getByAltText('Jumpman')).toBeInTheDocument()
  })

  it('calls onBack when the Back link is clicked', async () => {
    vi.stubEnv('VITE_PEXELS_API_KEY', '')
    const { default: Gallery } = await import('./Gallery')
    const onBack = vi.fn()
    render(<Gallery onBack={onBack} />)
    fireEvent.click(screen.getByText('Back'))
    expect(onBack).toHaveBeenCalledTimes(1)
  })
})
