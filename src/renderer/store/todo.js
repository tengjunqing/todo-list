import { reactive } from 'vue'

const state = reactive({
  editingTodo: null,
  showForm: false
})

export function useTodoStore() {
  function startEdit(todo) {
    state.editingTodo = { ...todo }
    state.showForm = true
  }

  function startAdd() {
    state.editingTodo = null
    state.showForm = true
  }

  function closeForm() {
    state.editingTodo = null
    state.showForm = false
  }

  return {
    state,
    startEdit,
    startAdd,
    closeForm
  }
}