"use client"

import { useAppSelector } from "@/lib/hooks"
import { selectFilteredTodos } from "@/lib/features/todoSlice"
import TodoItem from "./TodoItem"

export default function TodoList() {
  const todos = useAppSelector(selectFilteredTodos)

  if (todos.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <div className="text-6xl mb-4">📝</div>
        <p className="text-lg">Chưa có công việc nào</p>
        <p className="text-sm">Hãy thêm công việc đầu tiên của bạn!</p>
      </div>
    )
  }

  return (
    <div className="space-y-2 mb-6">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
