<template>
  <div class="modal-overlay" @click.self="handleCancel">
    <div class="modal">
      <h3>{{ isEdit ? '编辑任务' : '添加任务' }}</h3>
      <div class="form-group">
        <label>任务标题</label>
        <input
          ref="titleInput"
          v-model="form.title"
          type="text"
          placeholder="输入任务标题..."
          @keydown.enter="handleSubmit"
        />
      </div>
      <div class="form-group">
        <label>描述（可选）</label>
        <textarea v-model="form.description" placeholder="任务描述..." rows="2"></textarea>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>日期</label>
          <input v-model="form.date" type="date" />
        </div>
        <div class="form-group">
          <label>优先级</label>
          <select v-model="form.priority">
            <option value="high">高</option>
            <option value="normal">中</option>
            <option value="low">低</option>
          </select>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn-cancel" @click="handleCancel">取消</button>
        <button class="btn-submit" @click="handleSubmit" :disabled="!form.title.trim()">
          {{ isEdit ? '保存' : '添加' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { useTodoStore } from '../store/todo'

export default {
  name: 'TodoForm',
  props: {
    currentDate: { type: String, default: '' }
  },
  emits: ['submit'],
  data() {
    return {
      form: {
        title: '',
        description: '',
        date: this.currentDate,
        priority: 'normal'
      }
    }
  },
  setup() {
    const store = useTodoStore()
    return { store }
  },
  computed: {
    isEdit() {
      return !!this.store.state.editingTodo
    }
  },
  created() {
    if (this.isEdit) {
      const todo = this.store.state.editingTodo
      this.form = {
        title: todo.title,
        description: todo.description || '',
        date: todo.date,
        priority: todo.priority
      }
    }
    this.$nextTick(() => {
      if (this.$refs.titleInput) this.$refs.titleInput.focus()
    })
  },
  watch: {
    currentDate(val) {
      if (!this.isEdit) {
        this.form.date = val
      }
    },
    'store.state.editingTodo'(todo) {
      if (todo) {
        this.form = {
          title: todo.title,
          description: todo.description || '',
          date: todo.date,
          priority: todo.priority
        }
        this.$nextTick(() => {
          if (this.$refs.titleInput) this.$refs.titleInput.focus()
        })
      }
    }
  },
  methods: {
    handleSubmit() {
      if (!this.form.title.trim()) return
      this.$emit('submit', {
        ...this.form,
        title: this.form.title.trim()
      }, this.isEdit ? this.store.state.editingTodo.id : null)
      this.store.closeForm()
    },
    handleCancel() {
      this.store.closeForm()
    }
  }
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}
.modal {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  width: 400px;
  max-width: 90vw;
  box-shadow: 0 8px 32px rgba(0,0,0,0.15);
}
.modal h3 {
  margin: 0 0 20px 0;
  font-size: 18px;
  color: #1a1a2e;
}
.form-group {
  margin-bottom: 14px;
}
.form-group label {
  display: block;
  font-size: 13px;
  color: #555;
  margin-bottom: 4px;
  font-weight: 500;
}
.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 8px 12px;
  border: 1.5px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  font-family: inherit;
  box-sizing: border-box;
}
.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  border-color: #4361ee;
}
.form-row {
  display: flex;
  gap: 12px;
}
.form-row .form-group {
  flex: 1;
}
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 6px;
}
.btn-cancel {
  padding: 8px 20px;
  background: #f5f5f5;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #555;
  transition: background 0.2s;
}
.btn-cancel:hover {
  background: #e8e8e8;
}
.btn-submit {
  padding: 8px 24px;
  background: #4361ee;
  color: #fff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}
.btn-submit:hover:not(:disabled) {
  background: #3a56d4;
}
.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>