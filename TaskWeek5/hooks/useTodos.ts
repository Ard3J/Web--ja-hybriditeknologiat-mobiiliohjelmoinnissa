import { TodoState, todoReducer, initialState, TodoAction, TodoItem } from "../reducers/todoReducer";
import { useReducer } from "react";

export type { TodoState, TodoItem, TodoAction } //Voidaan importata kaikki tarvittava yhdestä paikasta

export function useTodos() {
  const [todoState, changeTodoState] = useReducer(todoReducer, initialState)

  return {
    todos: todoState.todos,
    addTodo: (text: string) => changeTodoState({type: 'add', text}),
    toggleTodo: (id: number) => changeTodoState({type: 'toggle', id}),
    deleteTodo: (id: number) => changeTodoState({type: 'delete', id})
  }
}
