<template>
  <div class="page-anim" v-if="lesson">
    <div class="lesson-content">
      <button class="back-btn" @click="$emit('back')">← Back to Course</button>
      <h2>{{ lesson.title }}</h2>
      <div class="lesson-body" v-html="lesson.content"></div>
      <div class="lesson-nav">
        <button class="btn-outline" v-if="idx > 0" @click="$emit('prevLesson')">← Previous</button>
        <button class="btn-accent" @click="$emit('markDoneAndNext')">
          {{ idx < course.lessons.length - 1 ? 'Next Lesson →' : 'Take Quiz →' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ course: Object, lesson: Object, idx: Number })
defineEmits(['back', 'prevLesson', 'markDoneAndNext'])
</script>

<style scoped>
.page-anim { animation: pageIn 0.4s ease; position: relative; z-index: 1; }
.lesson-content {
  max-width: 800px;
  margin: 0 auto;
  padding: 50px 40px;
}
.lesson-content h2 {
  font-family: var(--font-head);
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 20px;
}
.lesson-body {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius2);
  padding: 36px;
  margin-bottom: 30px;
}
:deep(.lesson-body p) { color: var(--text2); line-height: 1.8; margin-bottom: 16px; font-size: 15px; }
:deep(.lesson-body h3) { font-family: var(--font-head); font-size: 18px; font-weight: 700; margin: 24px 0 12px; color: var(--accent); }
:deep(.code-block) {
  background: var(--bg);
  border: 1px solid var(--border2);
  border-radius: var(--radius);
  padding: 20px;
  margin: 16px 0;
  font-family: var(--font-mono);
  font-size: 13px;
  color: #7dd3fc;
  overflow-x: auto;
  line-height: 1.6;
}
:deep(.key-concept) {
  background: rgba(0,212,255,0.05);
  border-left: 3px solid var(--accent);
  padding: 16px 20px;
  border-radius: 0 var(--radius) var(--radius) 0;
  margin: 16px 0;
}
:deep(.key-concept p) { color: var(--text); margin: 0; }
.lesson-nav { display: flex; gap: 12px; justify-content: flex-end; }
</style>
