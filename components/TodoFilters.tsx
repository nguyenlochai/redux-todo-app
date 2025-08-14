"use client"

import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { setFilter, selectFilter } from "@/lib/features/todoSlice"
import { Button } from "@/components/ui/button"

export default function TodoFilters() {
  const dispatch = useAppDispatch()
  const currentFilter = useAppSelector(selectFilter)

  const filters = [
    { key: "all" as const, label: "Tất cả" },
    { key: "active" as const, label: "Đang làm" },
    { key: "completed" as const, label: "Hoàn thành" },
  ]

  return (
    <div className="flex justify-center gap-2 mb-6">
      {filters.map((filter) => (
        <Button
          key={filter.key}
          onClick={() => dispatch(setFilter(filter.key))}
          variant={currentFilter === filter.key ? "default" : "outline"}
          size="sm"
          className={currentFilter === filter.key ? "bg-blue-500 hover:bg-blue-600" : ""}
        >
          {filter.label}
        </Button>
      ))}
    </div>
  )
}
