import { create } from 'zustand'

export interface Todo {
  id: number
  text: string
  done: boolean
}

export type TodoFilter = 'all' | 'active' | 'done'

export interface TodoStore {
  todos: Todo[]
  filter: TodoFilter
  addTodo: (text: string) => void
  toggleTodo: (id: number) => void
  deleteTodo: (id: number) => void
  setFilter: (filter: TodoFilter) => void
  clearDone: () => void
}

/**
 * Store Zustand untuk daftar todo.
 *
 * Bedanya dengan useState: state ini hidup di luar komponen, jadi bisa
 * dibaca komponen mana pun tanpa perlu props.
 */
export const useTodoStore = create<TodoStore>((set) => ({
  todos: [
    { id: 1, text: 'Belajar Zustand', done: false },
    { id: 2, text: 'Baca dokumentasi create()', done: true },
  ],
  filter: 'all',

  addTodo: (text) => {
    const cleanText = text.trim()

    // Todo kosong tidak perlu disimpan.
    if (cleanText === '') {
      return
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: cleanText,
      done: false,
    }

    set((state) => ({ todos: [...state.todos, newTodo] }))
  },

  toggleTodo: (id) => {
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      ),
    }))
  },

  deleteTodo: (id) => {
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    }))
  },

  setFilter: (filter) => {
    set({ filter })
  },

  clearDone: () => {
    set((state) => ({
      todos: state.todos.filter((todo) => !todo.done),
    }))
  },
}))

/**
 * Helper biasa (bukan bagian store) untuk memilih todo sesuai filter.
 */
export const filterTodos = (todos: Todo[], filter: TodoFilter): Todo[] => {
  if (filter === 'active') {
    return todos.filter((todo) => !todo.done)
  }

  if (filter === 'done') {
    return todos.filter((todo) => todo.done)
  }

  return todos
}
