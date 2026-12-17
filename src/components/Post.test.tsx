import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'
import Post from './Post'

describe('Post', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('hämtar rätt inlägg baserat på id', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      json: async () => ({
        id: 2,
        userId: 1,
        title: 'Mitt andra inlägg',
        body: 'Detta är inlägg nummer två',
      }),
    })

    vi.stubGlobal('fetch', mockFetch)

    render(<Post id={2} />)

    expect(
      await screen.findByText('Mitt andra inlägg')
    ).toBeInTheDocument()

    expect(mockFetch).toHaveBeenCalledWith(
      'https://jsonplaceholder.typicode.com/posts/2'
    )
  })
})