<template>
  <div class="course-card" @click="$emit('open', course)">
    <div class="course-banner" :style="{ background: course.color }">
      <span style="position:relative;z-index:1">{{ course.icon }}</span>
    </div>
    <div class="course-body">
      <div class="course-category">{{ course.category }}</div>
      <div class="course-title">{{ course.title }}</div>
      <div class="course-desc">{{ course.desc }}</div>
      <div class="course-meta">
        <span>📚 {{ course.lessons.length }} lessons</span>
        <span>❓ {{ course.quiz.length }} questions</span>
      </div>
      <div class="course-progress-bar">
        <div class="course-progress-fill" :style="{ width: progressPct + '%' }"></div>
      </div>
      <div class="course-footer">
        <span class="difficulty-badge" :class="'diff-' + course.difficulty">{{ course.difficulty }}</span>
        <button class="start-btn">
          {{ progressPct > 0 ? 'Continue →' : 'Start →' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  course: Object,
  progress: Object,
})
defineEmits(['open'])

const progressPct = computed(() => {
  const p = props.progress || {}
  const lessons = p.lessons || {}
  const done = props.course.lessons.filter(l => lessons[`${props.course.id}_${l.id}`]).length
  return props.course.lessons.length ? Math.round((done / props.course.lessons.length) * 100) : 0
})
</script>

<style scoped>
.course-card {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius2);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}
.course-card:hover {
  border-color: var(--border2);
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.3);
}
.course-banner {
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  position: relative;
  overflow: hidden;
}
.course-banner::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 40%, var(--bg2));
}
.course-body { padding: 20px; }
.course-category {
  font-size: 11px;
  font-family: var(--font-mono);
  color: var(--accent);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 8px;
}
.course-title {
  font-family: var(--font-head);
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 8px;
  line-height: 1.3;
}
.course-desc {
  font-size: 13px;
  color: var(--text2);
  line-height: 1.6;
  margin-bottom: 16px;
}
.course-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--text3);
  font-family: var(--font-mono);
  margin-bottom: 16px;
}
.course-progress-bar {
  height: 3px;
  background: var(--border);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 12px;
}
.course-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--purple));
  border-radius: 3px;
  transition: width 0.6s ease;
}
.course-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.start-btn {
  padding: 7px 16px;
  background: rgba(0,212,255,0.1);
  border: 1px solid rgba(0,212,255,0.25);
  border-radius: 8px;
  color: var(--accent);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  font-family: var(--font-body);
  transition: all 0.2s;
}
.start-btn:hover { background: rgba(0,212,255,0.2); }
</style>
