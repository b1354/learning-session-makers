import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import ZustandTodoDemo from '../practice/state-management/zustand/ZustandTodoDemo'

const steps = [
  {
    title: 'Buat store dengan create()',
    body: 'Satu file berisi state dan action. Tidak perlu action type, reducer, atau Provider.',
  },
  {
    title: 'Pilih data yang dibutuhkan',
    body: 'useTodoStore((state) => state.todos) hanya berlangganan ke potongan state itu saja.',
  },
  {
    title: 'Panggil action dari komponen mana pun',
    body: 'Komponen input dan komponen item sama-sama mengakses store tanpa props.',
  },
  {
    title: 'Ubah state secara immutable',
    body: 'Action memakai spread/map/filter supaya React tahu ada perubahan.',
  },
]

const ZustandPage = () => {
  return (
    <div className="min-h-screen bg-surface-50 text-surface-900">
      <div className="container-page py-8 sm:py-12 lg:py-16">
        <header className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-display-sm font-bold text-surface-900">Zustand</h1>
              <p className="text-body-lg text-surface-600 mt-2 max-w-2xl">
                State management kecil tanpa boilerplate. Contoh di bawah memakai studi kasus
                todo list: tambah, centang, hapus, filter, dan statistik.
              </p>
            </div>
            <Badge variant="primary" size="lg">
              Zustand v5
            </Badge>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_20rem] gap-6 items-start mb-10">
          <ZustandTodoDemo />

          <Card variant="outlined" padding="lg" className="lg:sticky lg:top-6">
            <h2 className="text-heading-sm font-semibold text-surface-900 mb-3">
              Cara Kerjanya
            </h2>
            <ol className="space-y-3">
              {steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-body-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="text-body-sm text-surface-600">
                    <span className="font-medium text-surface-900">{step.title}</span> —{' '}
                    {step.body}
                  </span>
                </li>
              ))}
            </ol>
          </Card>
        </div>

        <Card variant="outlined" padding="lg">
          <h2 className="text-heading-md font-semibold text-surface-900 mb-3">Isi store</h2>
          <pre className="bg-surface-900 text-surface-100 rounded-xl p-4 overflow-x-auto text-body-xs leading-relaxed">
            <code>{`export const useTodoStore = create<TodoStore>((set) => ({
  todos: [],
  filter: 'all',

  addTodo: (text) => set((state) => ({
    todos: [...state.todos, { id: Date.now(), text, done: false }],
  })),

  toggleTodo: (id) => set((state) => ({
    todos: state.todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ),
  })),

  setFilter: (filter) => set({ filter }),
}))`}</code>
          </pre>
          <p className="text-body-sm text-surface-500 mt-3">
            File lengkap: <code className="font-mono text-body-xs bg-surface-100 px-1.5 py-0.5 rounded">src/practice/zustand/useTodoStore.ts</code>
          </p>
        </Card>
      </div>
    </div>
  )
}

export default ZustandPage
