export interface TodoState {
  todos: TodoItem[]
}

export type TodoItem = {
  id: number
  text: string
  completed: boolean
}

export type TodoAction =
  | { type: 'add', text: string }
  | { type: 'toggle', id: number }
  | { type: 'delete', id: number }

export const initialState: TodoState = {
  todos: []
}

export function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'add':
      return {
        ...state,
        todos: [...state.todos, { id: Date.now(), text: action.text, completed: false }]
      }
    case 'toggle':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.id ? { ...todo, completed: !todo.completed } : todo)
      }
    case 'delete':
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.id)
      }
  }
}
