import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

export interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: string
}

interface TodoState {
  todos: Todo[]
  filter: "all" | "active" | "completed"
}

const initialState: TodoState = {
  todos: [],
  filter: "all",
}

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: action.payload,
        completed: false,
        createdAt: new Date().toISOString(),
      }
      state.todos.unshift(newTodo)
    },

    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.todos.find((todo) => todo.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
      }
    },

    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload)
    },

    editTodo: (state, action: PayloadAction<{ id: string; text: string }>) => {
      const todo = state.todos.find((todo) => todo.id === action.payload.id)
      if (todo) {
        todo.text = action.payload.text
      }
    },

    clearCompleted: (state) => {
      state.todos = state.todos.filter((todo) => !todo.completed)
    },

    setFilter: (state, action: PayloadAction<"all" | "active" | "completed">) => {
      state.filter = action.payload
    },

    toggleAllTodos: (state) => {
      const allCompleted = state.todos.every((todo) => todo.completed)
      state.todos.forEach((todo) => {
        todo.completed = !allCompleted
      })
    },
  },
})

export const { addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, setFilter, toggleAllTodos } =
  todoSlice.actions

export default todoSlice.reducer

// Selectors
export const selectTodos = (state: { todos: TodoState }) => state.todos.todos
export const selectFilter = (state: { todos: TodoState }) => state.todos.filter
export const selectFilteredTodos = (state: { todos: TodoState }) => {
  const { todos, filter } = state.todos
  switch (filter) {
    case "active":
      return todos.filter((todo) => !todo.completed)
    case "completed":
      return todos.filter((todo) => todo.completed)
    default:
      return todos
  }
}
export const selectTodoStats = (state: { todos: TodoState }) => {
  const todos = state.todos.todos
  return {
    total: todos.length,
    completed: todos.filter((todo) => todo.completed).length,
    active: todos.filter((todo) => !todo.completed).length,
  }
}
