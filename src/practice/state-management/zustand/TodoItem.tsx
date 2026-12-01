import { useTodoStore, type Todo } from './useTodoStore'

interface TodoItemProps {
  todo: Todo
}

/**
 * Setiap item mengambil action sendiri dari store.
 * Tidak ada callback yang dioper dari parent.
 */
const TodoItem = ({ todo }: TodoItemProps) => {
  const toggleTodo = useTodoStore((state) => state.toggleTodo)
  const deleteTodo = useTodoStore((state) => state.deleteTodo)

  return (
    <li className="flex items-center gap-3 p-3 bg-surface-50 rounded-xl border border-surface-100">
      <input
        id={`todo-${todo.id}`}
        type="checkbox"
        checked={todo.done}
        onChange={() => toggleTodo(todo.id)}
        className="h-4 w-4 cursor-pointer rounded border-surface-300 accent-brand-600"
      />

      <label
        htmlFor={`todo-${todo.id}`}
        className={`flex-1 text-body-md cursor-pointer select-none ${
          todo.done ? 'text-surface-400 line-through' : 'text-surface-800'
        }`}
      >
        {todo.text}
      </label>

      <button
        type="button"
        onClick={() => deleteTodo(todo.id)}
        aria-label={`Hapus ${todo.text}`}
        className="text-body-xs font-medium text-danger-600 hover:text-danger-700 px-2 py-1 rounded-lg hover:bg-danger-50"
      >
        Hapus
      </button>
    </li>
  )
}

export default TodoItem
