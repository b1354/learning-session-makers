import { useState, type SyntheticEvent } from 'react'

import { Button } from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import { useTodoStore } from './useTodoStore'

/**
 * Komponen input. Perhatikan: tidak ada props `onAdd` dan tidak ada state
 * todo di sini. Komponen ini langsung memanggil action dari store.
 */
const TodoInput = () => {
  const [text, setText] = useState('')
  const addTodo = useTodoStore((state) => state.addTodo)

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()
    addTodo(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 sm:items-end">
      <Input
        id="todo-input"
        label="Todo baru"
        placeholder="cth. Latihan membuat store Zustand"
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="flex-1"
      />
      <Button type="submit" className="h-[42px]">
        Tambah
      </Button>
    </form>
  )
}

export default TodoInput
