"use client"

import { Provider } from "react-redux"
import { store } from "@/lib/store"
import TodoApp from "@/components/TodoApp"

export default function Home() {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Quản lý công việc</h1>
            <TodoApp />
          </div>
        </div>
      </div>
    </Provider>
  )
}
