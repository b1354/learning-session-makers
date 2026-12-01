import { useTodoStore } from './useTodoStore'

const TodoStats = () => {
  const todos = useTodoStore((state) => state.todos)
  const clearDone = useTodoStore((state) => state.clearDone)

  const total = todos.length
  const done = todos.filter((todo) => todo.done).length
  const active = total - done

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="text-body-sm text-surface-600">
        <span className="font-semibold text-surface-900">{total}</span> total ·{' '}
        <span className="font-semibold text-brand-600">{active}</span> belum selesai ·{' '}
        <span className="font-semibold text-success-600">{done}</span> selesai
      </p>

      <button
        type="button"
        onClick={clearDone}
        disabled={done === 0}
        className="text-body-sm font-medium text-surface-600 hover:text-surface-900 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Hapus yang selesai
      </button>
    </div>
  )
}

export default TodoStats
