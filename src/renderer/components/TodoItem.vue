<template>
  <div class="todo-item" :class="{ completed: todo.completed, [`priority-${todo.priority}`]: true }">
    <label class="checkbox-wrapper" @click.prevent="handleToggle">
      <input type="checkbox" :checked="!!todo.completed" class="checkbox" />
      <span class="checkmark" :class="{ checked: todo.completed }">
        <svg v-if="todo.completed" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12" /></svg>
      </span>
    </label>
    <div class="todo-content" @click="handleEdit">
      <div class="todo-title" :class="{ 'line-through': todo.completed }">{{ todo.title }}</div>
      <div v-if="todo.description" class="todo-desc">{{ todo.description }}</div>
    </div>
    <div class="todo-actions">
      <span class="priority-badge" :class="`badge-${todo.priority}`">
        {{ priorityLabel }}
      </span>
      <button class="action-btn delete-btn" @click.stop="handleDelete" title="删除">✕</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TodoItem',
  props: {
    todo: { type: Object, required: true }
  },
  emits: ['toggle', 'edit', 'delete'],
  computed: {
    priorityLabel() {
      const map = { high: '高', normal: '中', low: '低' }
      return map[this.todo.priority] || '中'
    }
  },
  methods: {
    handleToggle() {
      this.$emit('toggle', this.todo)
    },
    handleEdit() {
      this.$emit('edit', this.todo)
    },
    handleDelete() {
      this.$emit('delete', this.todo)
    }
  }
}
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  margin-bottom: 6px;
  background: #fff;
  border-radius: 8px;
  border-left: 3px solid #4361ee;
  transition: all 0.2s;
  cursor: default;
}
.todo-item:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}
.todo-item.priority-high {
  border-left-color: #e74c3c;
}
.todo-item.priority-normal {
  border-left-color: #4361ee;
}
.todo-item.priority-low {
  border-left-color: #2ecc71;
}
.todo-item.completed {
  opacity: 0.6;
}
.checkbox-wrapper {
  cursor: pointer;
  flex-shrink: 0;
}
.checkbox {
  display: none;
}
.checkmark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: 2px solid #ccc;
  border-radius: 50%;
  transition: all 0.2s;
  color: #fff;
}
.checkmark.checked {
  background: #4361ee;
  border-color: #4361ee;
}
.todo-content {
  flex: 1;
  min-width: 0;
  cursor: pointer;
}
.todo-title {
  font-size: 14px;
  color: #1a1a2e;
  font-weight: 500;
}
.line-through {
  text-decoration: line-through;
  color: #888;
}
.todo-desc {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.todo-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.priority-badge {
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
  font-weight: 600;
}
.badge-high {
  background: #fdecea;
  color: #e74c3c;
}
.badge-normal {
  background: #eef2ff;
  color: #4361ee;
}
.badge-low {
  background: #e8f8f0;
  color: #2ecc71;
}
.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 14px;
  padding: 4px;
  border-radius: 4px;
  transition: background 0.2s;
  color: #ccc;
}
.delete-btn:hover {
  background: #fdecea;
  color: #e74c3c;
}
</style>