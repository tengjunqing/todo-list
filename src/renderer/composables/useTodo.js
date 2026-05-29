import { ref, watch } from 'vue'

const selectedDate = ref(formatDate(new Date()))
const calendarYear = ref(new Date().getFullYear())
const calendarMonth = ref(new Date().getMonth())
const todos = ref([])
const monthStats = ref({})
const stats = ref({ total: 0, done: 0 })

function formatDate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function getYearMonthStr(year, month) {
  return `${year}-${String(month + 1).padStart(2, '0')}`
}

export function useTodo() {
  const api = window.todoAPI

  async function loadTodosByDate(date) {
    if (!date) return
    try {
      todos.value = await api.getByDate(date)
      const s = await api.getStats(date)
      stats.value = { total: s.total || 0, done: s.done || 0 }
    } catch (e) {
      console.error('Failed to load todos:', e)
    }
  }

  async function loadMonthStats(year, month) {
    try {
      const rows = await api.getByMonth(getYearMonthStr(year, month))
      const map = {}
      for (const row of rows) {
        map[row.date] = { count: row.count, done: row.done }
      }
      monthStats.value = map
    } catch (e) {
      console.error('Failed to load month stats:', e)
    }
  }

  async function addTodo(todo) {
    await api.add(todo)
    await loadTodosByDate(selectedDate.value)
    await loadMonthStats(calendarYear.value, calendarMonth.value)
  }

  async function updateTodo(id, updates) {
    await api.update(id, updates)
    await loadTodosByDate(selectedDate.value)
    await loadMonthStats(calendarYear.value, calendarMonth.value)
  }

  async function deleteTodo(id) {
    await api.delete(id)
    await loadTodosByDate(selectedDate.value)
    await loadMonthStats(calendarYear.value, calendarMonth.value)
  }

  function selectDate(date) {
    selectedDate.value = date
  }

  function prevMonth() {
    if (calendarMonth.value === 0) {
      calendarMonth.value = 11
      calendarYear.value--
    } else {
      calendarMonth.value--
    }
  }

  function nextMonth() {
    if (calendarMonth.value === 11) {
      calendarMonth.value = 0
      calendarYear.value++
    } else {
      calendarMonth.value++
    }
  }

  function goToday() {
    const now = new Date()
    calendarYear.value = now.getFullYear()
    calendarMonth.value = now.getMonth()
    selectedDate.value = formatDate(now)
  }

  watch([calendarYear, calendarMonth], () => {
    loadMonthStats(calendarYear.value, calendarMonth.value)
  }, { immediate: true })

  watch(selectedDate, () => {
    loadTodosByDate(selectedDate.value)
  }, { immediate: true })

  return {
    selectedDate,
    calendarYear,
    calendarMonth,
    todos,
    monthStats,
    stats,
    addTodo,
    updateTodo,
    deleteTodo,
    selectDate,
    prevMonth,
    nextMonth,
    goToday,
    formatDate
  }
}