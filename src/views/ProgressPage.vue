<template>
  <div class="page-anim">
    <div class="progress-container">
      <div class="progress-title">My Progress</div>
      <div class="progress-subtitle">// {{ user?.name }} — {{ quizzes.length }} quizzes taken · {{ lessonCount }} lessons completed</div>

      <div class="charts-grid">
        <div class="chart-card">
          <h3><div class="dot"></div> Quiz Scores Over Time</h3>
          <div class="chart-wrapper"><canvas ref="chartScores"></canvas></div>
        </div>
        <div class="chart-card">
          <h3><div class="dot"></div> Performance by Subject</h3>
          <div class="chart-wrapper"><canvas ref="chartSubjects"></canvas></div>
        </div>
        <div class="chart-card">
          <h3><div class="dot"></div> Activity (Last 7 Days)</h3>
          <div class="chart-wrapper"><canvas ref="chartActivity"></canvas></div>
        </div>
        <div class="chart-card">
          <h3><div class="dot"></div> Lessons Completed</h3>
          <div class="chart-wrapper"><canvas ref="chartLessons"></canvas></div>
        </div>
      </div>

      <div class="section-title" style="margin-bottom:16px"><div class="dot"></div> Course Progress</div>
      <div class="progress-courses">
        <div class="pc-item" v-for="course in courses" :key="course.id">
          <div class="pc-icon">{{ course.icon }}</div>
          <div class="pc-info">
            <div class="pc-name">{{ course.title }}</div>
            <div style="font-size:12px;color:var(--text3);font-family:var(--font-mono);margin-bottom:8px">
              {{ doneLessons(course) }}/{{ course.lessons.length }} lessons · Best score: {{ bestScore(course) }}%
            </div>
            <div class="pc-bar"><div class="pc-fill" :style="{ width: lessonPct(course) + '%' }"></div></div>
          </div>
          <div class="pc-score" :style="{ color: lessonPct(course) === 100 ? 'var(--green)' : lessonPct(course) > 0 ? 'var(--accent)' : 'var(--text3)' }">
            {{ lessonPct(course) }}%
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { Chart, registerables } from 'chart.js'
import { COURSES } from '../data/courses.js'

Chart.register(...registerables)

const props = defineProps({ user: Object, progress: Object })

const chartScores = ref(null)
const chartSubjects = ref(null)
const chartActivity = ref(null)
const chartLessons = ref(null)
let charts = []

const quizzes = computed(() => props.progress?.quizzes || [])
const lessonCount = computed(() => Object.keys(props.progress?.lessons || {}).length)
const courses = COURSES

function doneLessons(course) {
  return course.lessons.filter(l => props.progress?.lessons?.[`${course.id}_${l.id}`]).length
}
function lessonPct(course) {
  return course.lessons.length ? Math.round((doneLessons(course) / course.lessons.length) * 100) : 0
}
function bestScore(course) {
  return props.progress?.scores?.[course.id] || 0
}

const chartOpts = (label) => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { backgroundColor: '#1a2332', titleColor: '#e8edf3', bodyColor: '#8899aa', borderColor: '#1e2d3d', borderWidth: 1 }
  },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#556677', font: { family: 'DM Mono', size: 11 } } },
    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#556677', font: { family: 'DM Mono', size: 11 } }, beginAtZero: true, max: 100 }
  }
})

function destroyCharts() {
  charts.forEach(c => c?.destroy())
  charts = []
}

function buildCharts() {
  destroyCharts()
  const qs = quizzes.value

  // Scores over time
  charts.push(new Chart(chartScores.value, {
    type: 'line',
    data: {
      labels: qs.length ? qs.map((_, i) => `Quiz ${i + 1}`) : ['—'],
      datasets: [{ label: 'Score', data: qs.length ? qs.map(q => q.score) : [0], borderColor: '#00d4ff', backgroundColor: 'rgba(0,212,255,0.08)', fill: true, tension: 0.4, pointBackgroundColor: '#00d4ff', pointRadius: 5 }]
    },
    options: chartOpts('Score (%)')
  }))

  // By subject
  const subjectMap = {}
  qs.forEach(q => {
    const key = q.courseName.split(' ').slice(0, 3).join(' ')
    if (!subjectMap[key]) subjectMap[key] = []
    subjectMap[key].push(q.score)
  })
  const subjectLabels = Object.keys(subjectMap)
  const subjectAvgs = subjectLabels.map(k => Math.round(subjectMap[k].reduce((a, b) => a + b, 0) / subjectMap[k].length))
  charts.push(new Chart(chartSubjects.value, {
    type: 'bar',
    data: {
      labels: subjectLabels.length ? subjectLabels : ['No data yet'],
      datasets: [{ label: 'Avg Score', data: subjectAvgs.length ? subjectAvgs : [0], backgroundColor: subjectLabels.map((_, i) => `hsl(${190 + i * 30},80%,55%)`), borderRadius: 6 }]
    },
    options: chartOpts('Avg Score (%)')
  }))

  // Activity last 7 days
  const last7 = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i)
    const ds = d.toISOString().slice(0, 10)
    last7.push({ label: d.toLocaleDateString('en', { weekday: 'short' }), count: qs.filter(q => q.date?.startsWith(ds)).length })
  }
  charts.push(new Chart(chartActivity.value, {
    type: 'bar',
    data: {
      labels: last7.map(d => d.label),
      datasets: [{ label: 'Quizzes', data: last7.map(d => d.count), backgroundColor: last7.map(d => d.count > 0 ? 'rgba(0,230,118,0.7)' : 'rgba(255,255,255,0.05)'), borderRadius: 6 }]
    },
    options: { ...chartOpts('Quizzes Taken'), scales: { ...chartOpts().scales, y: { ...chartOpts().scales?.y, max: undefined } } }
  }))

  // Lessons doughnut
  const totalL = COURSES.reduce((s, c) => s + c.lessons.length, 0)
  const doneL = lessonCount.value
  charts.push(new Chart(chartLessons.value, {
    type: 'doughnut',
    data: {
      labels: ['Completed', 'Remaining'],
      datasets: [{ data: [doneL, Math.max(0, totalL - doneL)], backgroundColor: ['rgba(0,212,255,0.8)', 'rgba(255,255,255,0.05)'], borderColor: ['#00d4ff', 'transparent'], borderWidth: 2 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#8899aa', font: { family: 'DM Mono' } } } }, cutout: '70%' }
  }))
}

onMounted(buildCharts)
onUnmounted(destroyCharts)
watch(() => props.progress, buildCharts, { deep: true })
</script>

<style scoped>
.page-anim { animation: pageIn 0.4s ease; position: relative; z-index: 1; }
.progress-container { max-width: 1100px; margin: 0 auto; padding: 50px 40px; }
.progress-title { font-family: var(--font-head); font-size: 32px; font-weight: 800; margin-bottom: 8px; }
.progress-subtitle { color: var(--text3); font-family: var(--font-mono); font-size: 14px; margin-bottom: 40px; }
.charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px; }
.progress-courses { display: grid; gap: 12px; margin-top: 16px; }
.pc-item {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px 24px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.pc-icon { font-size: 24px; }
.pc-info { flex: 1; }
.pc-name { font-weight: 600; font-size: 15px; margin-bottom: 6px; }
.pc-bar { height: 4px; background: var(--border); border-radius: 4px; overflow: hidden; }
.pc-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--purple)); border-radius: 4px; }
.pc-score { font-family: var(--font-mono); font-size: 14px; font-weight: 500; }

@media (max-width: 768px) {
  .charts-grid { grid-template-columns: 1fr; }
}
</style>
