<template>
  <div class="page-anim" v-if="course">
    <div class="course-detail-header">
      <div style="max-width:1200px;margin:0 auto;padding:0 40px">
        <button class="back-btn" @click="$emit('back')">← Back to Courses</button>
        <div class="cd-title">{{ course.icon }} {{ course.title }}</div>
        <div class="cd-desc">{{ course.desc }}</div>
        <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
          <span class="difficulty-badge" :class="'diff-' + course.difficulty">{{ course.difficulty }}</span>
          <span style="font-size:13px;color:var(--text3);font-family:var(--font-mono)">{{ course.lessons.length }} lessons</span>
          <button class="btn-accent" style="margin-left:auto" @click="$emit('startQuiz', course)">Take Quiz →</button>
        </div>
      </div>
    </div>

    <div class="lessons-list">
      <div
        class="lesson-item"
        v-for="(lesson, idx) in course.lessons"
        :key="lesson.id"
        @click="$emit('openLesson', { course, lesson, idx })"
      >
        <div class="lesson-num" :class="{ done: isLessonDone(lesson) }">
          {{ isLessonDone(lesson) ? '✓' : String(idx + 1).padStart(2, '0') }}
        </div>
        <div class="lesson-info">
          <div class="lesson-title">{{ lesson.title }}</div>
          <div class="lesson-meta">{{ lesson.duration }}</div>
        </div>
        <div class="lesson-arrow">›</div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ course: Object, progress: Object })
defineEmits(['back', 'openLesson', 'startQuiz'])

function isLessonDone(lesson) {
  return !!(props.progress?.lessons?.[`${props.course.id}_${lesson.id}`])
}
</script>

<style scoped>
.page-anim { animation: pageIn 0.4s ease; position: relative; z-index: 1; }
.course-detail-header {
  background: var(--bg2);
  border-bottom: 1px solid var(--border);
  padding: 50px 0 40px;
}
.cd-title {
  font-family: var(--font-head);
  font-size: 36px;
  font-weight: 800;
  margin-bottom: 12px;
}
.cd-desc {
  font-size: 16px;
  color: var(--text2);
  max-width: 600px;
  line-height: 1.7;
  margin-bottom: 24px;
}
.lessons-list {
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 40px;
  display: grid;
  gap: 12px;
}
.lesson-item {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  cursor: pointer;
  transition: all 0.2s;
}
.lesson-item:hover { border-color: var(--border2); background: var(--surface); }
.lesson-num {
  width: 36px; height: 36px;
  background: var(--bg3);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text3);
  flex-shrink: 0;
}
.lesson-num.done {
  background: rgba(0,230,118,0.1);
  color: var(--green);
  border: 1px solid rgba(0,230,118,0.2);
}
.lesson-info { flex: 1; }
.lesson-title { font-weight: 600; font-size: 15px; margin-bottom: 4px; }
.lesson-meta { font-size: 12px; color: var(--text3); font-family: var(--font-mono); }
.lesson-arrow { color: var(--text3); font-size: 18px; }
</style>
