import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TodoApp from './TodoApp'

describe('TodoFilter', () => {
  it('visar endast färdiga uppgifter när Klara väljs', async () => {
    const user = userEvent.setup()

    render(<TodoApp />)

    const input = screen.getByLabelText('Ny uppgift')
    const addButton = screen.getByRole('button', {
      name: 'Lägg till',
    })

    await user.type(input, 'Handla')
    await user.click(addButton)

    await user.type(input, 'Städa')
    await user.click(addButton)

    await user.click(
      screen.getByRole('checkbox', { name: 'Handla' })
    )

    await user.click(
      screen.getByRole('button', { name: 'Klara' })
    )

    expect(screen.getByText('Handla')).toBeInTheDocument()

    expect(
      screen.queryByText('Städa')
    ).not.toBeInTheDocument()
  })
})