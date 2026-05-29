<template>
  <div class="calendar">
    <div class="calendar-header">
      <button class="nav-btn" @click="$emit('prev')">&laquo;</button>
      <span class="calendar-title">{{ year }}年{{ month + 1 }}月</span>
      <button class="nav-btn" @click="$emit('next')">&raquo;</button>
    </div>
    <div class="calendar-weekdays">
      <div v-for="d in weekdays" :key="d" class="weekday">{{ d }}</div>
    </div>
    <div class="calendar-grid">
      <CalendarDay
        v-for="day in calendarDays"
        :key="day.key"
        :day="day"
        :selectedDate="selectedDate"
        :stats="monthStats[day.dateStr] || null"
        @select="$emit('selectDate', $event)"
      />
    </div>
    <div class="calendar-footer">
      <button class="today-btn" @click="$emit('goToday')">今天</button>
    </div>
  </div>
</template>

<script>
import CalendarDay from './CalendarDay.vue'

export default {
  name: 'Calendar',
  components: { CalendarDay },
  props: {
    year: { type: Number, required: true },
    month: { type: Number, required: true },
    selectedDate: { type: String, default: '' },
    monthStats: { type: Object, default: () => ({}) }
  },
  emits: ['prev', 'next', 'selectDate', 'goToday'],
  data() {
    return {
      weekdays: ['一', '二', '三', '四', '五', '六', '日']
    }
  },
  computed: {
    calendarDays() {
      const days = []
      const firstDay = new Date(this.year, this.month, 1)
      let startWeekday = firstDay.getDay()
      startWeekday = startWeekday === 0 ? 6 : startWeekday - 1

      const daysInMonth = new Date(this.year, this.month + 1, 0).getDate()

      const prevMonthDays = new Date(this.year, this.month, 0).getDate()
      for (let i = startWeekday - 1; i >= 0; i--) {
        const d = prevMonthDays - i
        const m = this.month === 0 ? 11 : this.month - 1
        const y = this.month === 0 ? this.year - 1 : this.year
        days.push({
          day: d,
          dateStr: this.formatYMD(y, m, d),
          isCurrentMonth: false,
          key: `prev-${d}`
        })
      }

      for (let d = 1; d <= daysInMonth; d++) {
        days.push({
          day: d,
          dateStr: this.formatYMD(this.year, this.month, d),
          isCurrentMonth: true,
          key: `curr-${d}`
        })
      }

      const remaining = 42 - days.length
      for (let d = 1; d <= remaining; d++) {
        const m = this.month === 11 ? 0 : this.month + 1
        const y = this.month === 11 ? this.year + 1 : this.year
        days.push({
          day: d,
          dateStr: this.formatYMD(y, m, d),
          isCurrentMonth: false,
          key: `next-${d}`
        })
      }

      return days
    }
  },
  methods: {
    formatYMD(y, m, d) {
      return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
    }
  }
}
</script>

<style scoped>
.calendar {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}
.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
  padding: 0 4px;
}
.calendar-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a2e;
}
.nav-btn {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #555;
  padding: 4px 10px;
  border-radius: 6px;
  transition: background 0.2s;
}
.nav-btn:hover {
  background: #f0f0f0;
}
.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 4px;
}
.weekday {
  text-align: center;
  font-size: 12px;
  color: #888;
  padding: 4px 0;
  font-weight: 500;
}
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
}
.calendar-footer {
  text-align: center;
  margin-top: 10px;
}
.today-btn {
  background: #4361ee;
  color: #fff;
  border: none;
  padding: 6px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  transition: background 0.2s;
}
.today-btn:hover {
  background: #3a56d4;
}
</style>