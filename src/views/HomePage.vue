<template>
  <div class="page-anim">
    <!-- Hero -->
    <div class="hero">
      <div class="hero-tag">
        <div class="online-dot"></div>
        Platform v2.0 — Live
      </div>
      <h1>Master New Skills<br>with <span class="accent">Structured</span><br><span class="gold">Learning</span> Paths</h1>
      <p>A complete learning platform with curated courses, interactive quizzes, and real-time progress analytics — built for the modern learner.</p>
      <div class="hero-stats">
        <div class="stat-item">
          <div class="stat-number"><span>{{ courses.length }}</span></div>
          <div class="stat-label">// total courses</div>
        </div>
        <div class="stat-item">
          <div class="stat-number"><span>{{ totalLessons }}</span>+</div>
          <div class="stat-label">// lessons available</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">100<span>%</span></div>
          <div class="stat-label">// free access</div>
        </div>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="stats-grid">
      <div class="stat-card" v-for="s in statCards" :key="s.label">
        <div class="sc-icon">{{ s.icon }}</div>
        <div class="sc-num" :style="{ color: s.color }">{{ s.value }}</div>
        <div class="sc-label">{{ s.label }}</div>
      </div>
    </div>

    <!-- Featured Courses -->
    <div class="section">
      <div class="section-header">
        <div class="section-title"><div class="dot"></div> Featured Courses</div>
        <button class="btn-outline" @click="$emit('navigate', 'courses')">View All →</button>
      </div>
      <div class="courses-grid">
        <CourseCard
          v-for="course in featured"
          :key="course.id"
          :course="course"
          :progress="progress"
          @open="$emit('openCourse', course)"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import CourseCard from '../components/CourseCard.vue'
import { COURSES } from '../data/courses.js'

const props = defineProps({ user: Object, progress: Object })
defineEmits(['navigate', 'openCourse'])

const courses = COURSES
const totalLessons = computed(() => courses.reduce((s, c) => s + c.lessons.length, 0))
const featured = computed(() => courses.slice(0, 4))

const statCards = computed(() => {
  const quizzes = props.progress?.quizzes || []
  const lessons = Object.keys(props.progress?.lessons || {}).length
  const avg = quizzes.length ? Math.round(quizzes.reduce((s, q) => s + q.score, 0) / quizzes.length) : 0
  return [
    { icon: '📊', value: quizzes.length, label: 'Quizzes Taken', color: 'var(--accent)' },
    { icon: '✅', value: lessons, label: 'Lessons Done', color: 'var(--green)' },
    { icon: '🎯', value: avg + '%', label: 'Avg Score', color: 'var(--gold)' },
    { icon: '🏆', value: courses.length, label: 'Courses Available', color: 'var(--purple)' },
  ]
})
</script>

<style scoped>
.page-anim { animation: pageIn 0.4s ease; position: relative; z-index: 1; }
.hero {
  padding: 80px 40px 60px;
  max-width: 1200px;
  margin: 0 auto;
}
.hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(0,212,255,0.08);
  border: 1px solid rgba(0,212,255,0.2);
  border-radius: 100px;
  padding: 6px 14px;
  font-size: 12px;
  color: var(--accent);
  font-family: var(--font-mono);
  margin-bottom: 24px;
  letter-spacing: 0.05em;
}
.hero h1 {
  font-family: var(--font-head);
  font-size: clamp(36px, 5vw, 64px);
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 20px;
  max-width: 700px;
}
.hero h1 .accent { color: var(--accent); }
.hero h1 .gold { color: var(--gold); }
.hero p {
  font-size: 18px;
  color: var(--text2);
  max-width: 520px;
  line-height: 1.7;
  margin-bottom: 40px;
}
.hero-stats {
  display: flex;
  gap: 40px;
  margin-bottom: 50px;
  flex-wrap: wrap;
}
.stat-item { display: flex; flex-direction: column; gap: 4px; }
.stat-number {
  font-family: var(--font-head);
  font-size: 32px;
  font-weight: 800;
  color: var(--text);
}
.stat-number span { color: var(--accent); }
.stat-label { font-size: 13px; color: var(--text3); font-family: var(--font-mono); letter-spacing: 0.05em; }

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  max-width: 1200px;
  margin: 0 auto 50px;
  padding: 0 40px;
}
.stat-card {
  background: var(--bg2);
  border: 1px solid var(--border2);
  border-radius: var(--radius2);
  padding: 24px;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
}
.stat-card:hover { border-color: var(--accent); transform: translateY(-3px); box-shadow: var(--glow); }
.stat-card::before {
  content: '';
  position: absolute;
  top: -30px; right: -30px;
  width: 80px; height: 80px;
  background: var(--accent);
  opacity: 0.04;
  border-radius: 50%;
}
.sc-icon { font-size: 28px; margin-bottom: 12px; }
.sc-num { font-family: var(--font-head); font-size: 28px; font-weight: 800; color: var(--text); margin-bottom: 4px; }
.sc-label { font-size: 13px; color: var(--text3); }

@media (max-width: 768px) {
  .hero { padding: 50px 20px 40px; }
  .stats-grid { padding: 0 20px; }
}
</style>
