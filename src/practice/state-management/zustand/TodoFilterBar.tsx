import { useTodoStore, type TodoFilter } from './useTodoStore'

const filters: { value: TodoFilter; label: string }[] = [
  { value: 'all', label: 'Semua' },
  { value: 'active', label: 'Belum selesai' },
  { value: 'done', label: 'Selesai' },
]

const TodoFilterBar = () => {
  const filter = useTodoStore((state) => state.filter)
  const setFilter = useTodoStore((state) => state.setFilter)

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter todo">
      {filters.map((item) => {
        const isActive = filter === item.value

        return (
          <button
            key={item.value}
            type="button"
            onClick={() => setFilter(item.value)}
            aria-pressed={isActive}
            className={`px-3 py-1.5 rounded-lg text-body-sm font-medium transition-colors ${
              isActive
                ? 'bg-brand-600 text-white'
                : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}

export default TodoFilterBar
