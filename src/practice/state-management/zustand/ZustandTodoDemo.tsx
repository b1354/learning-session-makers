import { Card } from '../../../components/ui/Card'
import TodoFilterBar from './TodoFilterBar'
import TodoInput from './TodoInput'
import TodoList from './TodoList'
import TodoStats from './TodoStats'

/**
 * Semua komponen di bawah ini berbagi satu store.
 * Tidak ada prop drilling dan tidak perlu Provider di root aplikasi.
 */
const ZustandTodoDemo = () => {
  return (
    <Card variant="default" padding="lg">
      <div className="mb-5">
        <h2 className="text-heading-md font-semibold text-surface-900">Todo List</h2>
        <p className="text-body-sm text-surface-500 mt-1">
          Contoh paling sederhana: daftar todo dengan filter dan statistik.
        </p>
      </div>

      <div className="space-y-5">
        <TodoInput />
        <TodoFilterBar />
        <TodoStats />
        <TodoList />
      </div>
    </Card>
  )
}

export default ZustandTodoDemo
