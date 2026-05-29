<template>
  <div class="app">
    <div class="sidebar">
      <Calendar
        :year="calendarYear"
        :month="calendarMonth"
        :selectedDate="selectedDate"
        :monthStats="monthStats"
        @prev="prevMonth"
        @next="nextMonth"
        @selectDate="selectDate"
        @goToday="goToday"
      />
    </div>
    <div class="main">
      <TodoList
        :todos="todos"
        :stats="stats"
        :selectedDate="selectedDate"
        @toggle="handleToggle"
        @delete="handleDelete"
      />
    </div>
    <TodoForm
      v-if="store.state.showForm"
      :currentDate="selectedDate"
      @submit="handleFormSubmit"
    />
  </div>
</template>

<script>
import Calendar from './components/Calendar.vue'
import TodoList from './components/TodoList.vue'
import TodoForm from './components/TodoForm.vue'
import { useTodo } from './composables/useTodo'
import { useTodoStore } from './store/todo'

export default {
  name: 'App',
  components: { Calendar, TodoList, TodoForm },
  setup() {
    const todo = useTodo()
    const store = useTodoStore()
    return { ...todo, store }
  },
  methods: {
    async handleToggle(todo) {
      await this.updateTodo(todo.id, { completed: todo.completed ? 0 : 1 })
    },
    async handleDelete(todo) {
      if (confirm(`确定删除「${todo.title}」吗？`)) {
        await this.deleteTodo(todo.id)
      }
    },
    async handleFormSubmit(formData, editId) {
      if (editId) {
        await this.updateTodo(editId, formData)
      } else {
        await this.addTodo(formData)
      }
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: #f5f6fa;
  color: #333;
  overflow: hidden;
  user-select: none;
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 3px;
}
::-webkit-scrollbar-thumb:hover {
  background: #aaa;
}

.app {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.sidebar {
  width: 320px;
  padding: 16px;
  border-right: 1px solid #e8e8e8;
  background: #f5f6fa;
  overflow-y: auto;
  flex-shrink: 0;
}

.main {
  flex: 1;
  padding: 20px 24px;
  overflow-y: auto;
}
</style>