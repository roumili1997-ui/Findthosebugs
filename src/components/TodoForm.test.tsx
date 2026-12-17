import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import TodoForm from './TodoForm'

describe('TodoForm', () => {
  it('förhindrar tomma uppgifter och enbart mellanslag', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()

    render(<TodoForm onAdd={onAdd} />)

    const input = screen.getByLabelText('Ny uppgift')

    const button = screen.getByRole('button', {
      name: 'Lägg till',
    })

    await user.click(button)

    await user.type(input, '   ')
    await user.click(button)

    expect(onAdd).not.toHaveBeenCalled()
  })
})