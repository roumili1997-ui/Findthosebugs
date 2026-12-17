import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import TodoList from './TodoList'

describe('TodoList', () => {
  it('skickar rätt id när en uppgift bockas av', async () => {
    const user = userEvent.setup()
    const onToggle = vi.fn()
    const onDelete = vi.fn()

    const todos = [
      { id: 5, text: 'Handla', completed: false },
      { id: 12, text: 'Städa', completed: false },
    ]

    render(
      <TodoList
        todos={todos}
        onToggle={onToggle}
        onDelete={onDelete}
      />
    )

    const checkbox = screen.getByRole('checkbox', {
      name: 'Städa',
    })

    await user.click(checkbox)

    expect(onToggle).toHaveBeenCalledWith(12)
  })
})