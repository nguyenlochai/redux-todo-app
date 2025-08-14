import AddTodo from "./AddTodo"
import TodoList from "./TodoList"
import TodoFilters from "./TodoFilters"
import TodoStats from "./TodoStats"

export default function TodoApp() {
  return (
    <div className="bg-white rounded-lg shadow-xl p-6">
      <AddTodo />
      <TodoFilters />
      <TodoList />
      <TodoStats />
    </div>
  )
}
