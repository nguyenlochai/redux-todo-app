"use client"

import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { selectTodoStats, clearCompleted, toggleAllTodos } from "@/lib/features/todoSlice"
import { Button } from "@/components/ui/button"

export default function TodoStats() {
  const dispatch = useAppDispatch()
  const stats = useAppSelector(selectTodoStats)

  if (stats.total === 0) return null

  return (
    <div className="flex items-center justify-between pt-4 border-t border-gray-200 text-sm text-gray-600">
      <div className="flex items-center gap-4">
        <span>
          <strong>{stats.active}</strong> việc chưa làm
        </span>
        <span>
          <strong>{stats.completed}</strong> việc đã xong
        </span>
      </div>

      <div className="flex gap-2">
        <Button onClick={() => dispatch(toggleAllTodos())} variant="outline" size="sm" className="text-xs">
          {stats.completed === stats.total ? "Bỏ chọn tất cả" : "Chọn tất cả"}
        </Button>

        {stats.completed > 0 && (
          <Button
            onClick={() => dispatch(clearCompleted())}
            variant="outline"
            size="sm"
            className="text-xs text-red-600 hover:text-red-700"
          >
            Xóa đã xong ({stats.completed})
          </Button>
        )}
      </div>
    </div>
  )
}
