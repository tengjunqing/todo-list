<template>
  <div class="todo-list">
    <div class="list-header">
      <h2>{{ displayDate }}</h2>
      <span class="stats">共 {{ stats.total }} 项，已完成 {{ stats.done }} 项</span>
    </div>
    <div class="list-actions">
      <button class="add-btn" @click="store.startAdd()">+ 添加任务</button>
    </div>
    <div v-if="todos.length === 0" class="empty-state">
      <p>今天还没有任务</p>
      <p class="hint">点击「+ 添加任务」开始规划吧</p>
    </div>
    <transition-group name="list" tag="div" v-else>
      <TodoItem
        v-for="todo in sortedTodos"
        :key="todo.id"
        :todo="todo"
        @toggle="handleToggle"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </transition-group>
  </div>
</template>

<script>
import TodoItem from './TodoItem.vue'
import { useTodoStore } from '../store/todo'

const priorityOrder = { high: 0, normal: 1, low: 2 }

export default {
  name: 'TodoList',
  components: { TodoItem },
  props: {
    todos: { type: Array, default: () => [] },
    stats: { type: Object, default: () => ({ total: 0, done: 0 }) },
    selectedDate: { type: String, default: '' }
  },
  emits: ['toggle', 'edit', 'delete'],
  setup() {
    const store = useTodoStore()
    return { store }
  },
  computed: {
    displayDate() {
      if (!this.selectedDate) return ''
      const [y, m, d] = this.selectedDate.split('-')
      const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
      const date = new Date(y, m - 1, d)
      return `${y}年${parseInt(m)}月${parseInt(d)}日 ${weekdays[date.getDay()]}`
    },
    sortedTodos() {
      return [...this.todos].sort((a, b) => {
        if (a.completed !== b.completed) return a.completed - b.completed
        return (priorityOrder[a.priority] || 1) - (priorityOrder[b.priority] || 1)
      })
    }
  },
  methods: {
    handleToggle(todo) {
      this.$emit('toggle', todo)
    },
    handleEdit(todo) {
      this.store.startEdit(todo)
    },
    handleDelete(todo) {
      this.$emit('delete', todo)
    }
  }
}
</script>

<style scoped>
.todo-list {
  flex: 1;
  overflow-y: auto;
}
.list-header {
  margin-bottom: 16px;
}
.list-header h2 {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0 0 4px 0;
}
.stats {
  font-size: 13px;
  color: #888;
}
.list-actions {
  margin-bottom: 12px;
}
.add-btn {
  width: 100%;
  padding: 10px;
  background: #f8f9ff;
  border: 2px dashed #d0d5f5;
  border-radius: 8px;
  color: #4361ee;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;
}
.add-btn:hover {
  background: #eef2ff;
  border-color: #4361ee;
}
.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #999;
}
.empty-state p {
  margin: 4px 0;
}
.hint {
  font-size: 13px;
  color: #bbb;
}
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>