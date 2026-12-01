import TodoItem from './TodoItem'
import { filterTodos, useTodoStore } from './useTodoStore'

const TodoList = () => {
  // Ambil dua potong state. Zustand hanya me-render ulang komponen ini
  // kalau salah satu nilainya benar-benar berubah.
  const todos = useTodoStore((state) => state.todos)
  const filter = useTodoStore((state) => state.filter)

  const visibleTodos = filterTodos(todos, filter)

  if (visibleTodos.length === 0) {
    return (
      <div className="text-center py-10 border border-dashed border-surface-300 rounded-xl">
        <p className="text-body-md text-surface-600">Tidak ada todo di filter ini.</p>
        <p className="text-body-sm text-surface-400 mt-1">
          Tambah todo baru atau ganti filter.
        </p>
      </div>
    )
  }

  return (
    <ul className="space-y-2">
      {visibleTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}

export default TodoList
