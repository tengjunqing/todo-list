<template>
  <div
    class="calendar-day"
    :class="{
      'other-month': !day.isCurrentMonth,
      'selected': isSelected,
      'is-today': isToday
    }"
    @click="$emit('select', day.dateStr)"
  >
    <span class="day-number">{{ day.day }}</span>
    <div v-if="stats && day.isCurrentMonth" class="day-indicators">
      <span
        v-if="stats.done >= stats.count && stats.count > 0"
        class="indicator done-all"
      >✓</span>
      <span v-else class="indicator has-tasks">{{ stats.count }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CalendarDay',
  props: {
    day: { type: Object, required: true },
    selectedDate: { type: String, default: '' },
    stats: { type: Object, default: null }
  },
  emits: ['select'],
  computed: {
    isSelected() {
      return this.day.dateStr === this.selectedDate
    },
    isToday() {
      const now = new Date()
      const y = now.getFullYear()
      const m = String(now.getMonth() + 1).padStart(2, '0')
      const d = String(now.getDate()).padStart(2, '0')
      return this.day.dateStr === `${y}-${m}-${d}`
    }
  }
}
</script>

<style scoped>
.calendar-day {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 6px 2px;
  min-height: 44px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
  position: relative;
}
.calendar-day:hover {
  background: #eef2ff;
}
.calendar-day.other-month {
  opacity: 0.35;
}
.calendar-day.selected {
  background: #4361ee;
}
.calendar-day.selected .day-number {
  color: #fff;
  font-weight: 700;
}
.calendar-day.is-today:not(.selected) {
  background: #eef2ff;
  border: 1.5px solid #4361ee;
}
.day-number {
  font-size: 13px;
  color: #333;
  font-weight: 500;
  line-height: 1;
}
.day-indicators {
  margin-top: 2px;
  font-size: 10px;
  line-height: 1;
}
.indicator {
  display: inline-block;
  padding: 1px 5px;
  border-radius: 8px;
  font-weight: 600;
}
.has-tasks {
  background: #4361ee;
  color: #fff;
  font-size: 9px;
}
.done-all {
  background: #2ecc71;
  color: #fff;
  font-size: 10px;
}
.calendar-day.selected .has-tasks {
  background: #fff;
  color: #4361ee;
}
.calendar-day.selected .done-all {
  background: #fff;
  color: #2ecc71;
}
</style>