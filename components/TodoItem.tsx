"use client"

import type React from "react"

import { useState } from "react"
import { useAppDispatch } from "@/lib/hooks"
import { toggleTodo, deleteTodo, editTodo } from "@/lib/features/todoSlice"
import { Button } from "@/components/ui/button"
import type { Todo } from "@/lib/features/todoSlice"

interface TodoItemProps {
  todo: Todo
}

export default function TodoItem({ todo }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const dispatch = useAppDispatch()

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id))
  }

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id))
  }

  const handleEdit = () => {
    if (editText.trim() && editText !== todo.text) {
      dispatch(editTodo({ id: todo.id, text: editText.trim() }))
    }
    setIsEditing(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleEdit()
    } else if (e.key === "Escape") {
      setEditText(todo.text)
      setIsEditing(false)
    }
  }

  return (
    <div
      className={`flex items-center gap-3 p-4 border rounded-lg transition-all ${
        todo.completed ? "bg-gray-50 border-gray-200" : "bg-white border-gray-300 hover:border-blue-300"
      }`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
      />

      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEdit}
          onKeyDown={handleKeyPress}
          className="flex-1 px-2 py-1 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          autoFocus
        />
      ) : (
        <span
          className={`flex-1 cursor-pointer ${todo.completed ? "text-gray-500 line-through" : "text-gray-800"}`}
          onDoubleClick={() => setIsEditing(true)}
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-2">
        {!isEditing && (
          <Button
            onClick={() => setIsEditing(true)}
            variant="outline"
            size="sm"
            className="text-blue-600 hover:text-blue-700"
          >
            Sửa
          </Button>
        )}
        <Button
          onClick={handleDelete}
          variant="outline"
          size="sm"
          className="text-red-600 hover:text-red-700 bg-transparent"
        >
          Xóa
        </Button>
      </div>
    </div>
  )
}
