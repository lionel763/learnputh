<template>
  <div class="page-anim">
    <div class="admin-banner">
      <span class="admin-badge">ADMIN</span>
      <span style="font-family:var(--font-head);font-weight:700">Admin Control Panel</span>
      <span style="font-size:13px;color:var(--text3);font-family:var(--font-mono);margin-left:auto">Restricted Access</span>
    </div>

    <div class="admin-grid">
      <!-- Stats -->
      <div class="admin-stats-grid">
        <div class="admin-stat" v-for="s in statCards" :key="s.label">
          <div class="as-num" :style="{ color: s.color }">{{ s.value }}</div>
          <div class="as-label">{{ s.label }}</div>
        </div>
      </div>

      <!-- Users table -->
      <div class="users-table">
        <div class="table-header">
          <span>Registered Users</span>
          <span style="font-size:13px;color:var(--text3);font-family:var(--font-mono)">{{ students.length }} students</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Courses</th>
              <th>Quizzes</th>
              <th>Avg Score</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="students.length === 0">
              <td colspan="7" style="text-align:center;color:var(--text3);padding:30px">No students registered yet.</td>
            </tr>
            <tr v-for="u in students" :key="u.id">
              <td style="color:var(--text);font-weight:500">{{ u.name }}</td>
              <td>{{ u.email }}</td>
              <td><span class="difficulty-badge diff-beginner">Student</span></td>
              <td>{{ userCourses(u) }}</td>
              <td>{{ userQuizzes(u).length }}</td>
              <td :style="{ color: userAvg(u) >= 70 ? 'var(--green)' : 'var(--gold)' }">{{ userAvg(u) }}%</td>
              <td>{{ new Date(u.joined).toLocaleDateString() }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Chart -->
      <div class="chart-card">
        <h3><div class="dot"></div> Platform Quiz Scores Distribution</h3>
        <div class="chart-wrapper"><canvas ref="chartAdmin"></canvas></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Chart, registerables } from 'chart.js'
import { useStorage } from '../composables/useStorage.js'
import { COURSES } from '../data/courses.js'

Chart.register(...registerables)

const { getUsers, getProgress } = useStorage()
const chartAdmin = ref(null)
let adminChart = null

const allUsers = getUsers()
const students = computed(() => allUsers.filter(u => u.role !== 'admin'))

function userQuizzes(u) { return getProgress(u.id).quizzes || [] }
function userAvg(u) {
  const qs = userQuizzes(u)
  return qs.length ? Math.round(qs.reduce((s, q) => s + q.score, 0) / qs.length) : 0
}
function userCourses(u) { return new Set(userQuizzes(u).map(q => q.courseId)).size }

const allQuizzes = computed(() => students.value.flatMap(u => userQuizzes(u)))
const avgScore = computed(() => allQuizzes.value.length ? Math.round(allQuizzes.value.reduce((s, q) => s + q.score, 0) / allQuizzes.value.length) : 0)

const statCards = computed(() => [
  { value: students.value.length, label: 'Registered Students', color: 'var(--accent)' },
  { value: allQuizzes.value.length, label: 'Quizzes Completed', color: 'var(--purple)' },
  { value: COURSES.length, label: 'Active Courses', color: 'var(--gold)' },
  { value: avgScore.value + '%', label: 'Platform Avg Score', color: 'var(--green)' },
])

onMounted(() => {
  const buckets = { '0-20': 0, '21-40': 0, '41-60': 0, '61-80': 0, '81-100': 0 }
  allQuizzes.value.forEach(q => {
    if (q.score <= 20) buckets['0-20']++
    else if (q.score <= 40) buckets['21-40']++
    else if (q.score <= 60) buckets['41-60']++
    else if (q.score <= 80) buckets['61-80']++
    else buckets['81-100']++
  })
  adminChart = new Chart(chartAdmin.value, {
    type: 'bar',
    data: {
      labels: Object.keys(buckets),
      datasets: [{ data: Object.values(buckets), backgroundColor: ['#ff4757', '#ff6b35', '#f4c430', '#00d4ff', '#00e676'], borderRadius: 6 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { color: '#556677', font: { family: 'DM Mono', size: 11 } } },
        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#556677', font: { family: 'DM Mono', size: 11 } }, beginAtZero: true }
      }
    }
  })
})

onUnmounted(() => adminChart?.destroy())
</script>

<style scoped>
.page-anim { animation: pageIn 0.4s ease; position: relative; z-index: 1; }
.admin-banner {
  background: linear-gradient(135deg, rgba(168,85,247,0.15), rgba(0,212,255,0.08));
  border-bottom: 1px solid rgba(168,85,247,0.2);
  padding: 20px 40px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.admin-badge {
  background: rgba(168,85,247,0.2);
  border: 1px solid rgba(168,85,247,0.4);
  color: var(--purple);
  padding: 4px 12px;
  border-radius: 100px;
  font-size: 11px;
  font-family: var(--font-mono);
  font-weight: 500;
  letter-spacing: 0.06em;
}
.admin-grid { max-width: 1100px; margin: 0 auto; padding: 40px; }
.admin-stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 30px;
}
.admin-stat {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius2);
  padding: 24px;
}
.as-num { font-family: var(--font-head); font-size: 32px; font-weight: 800; margin-bottom: 4px; }
.as-label { font-size: 13px; color: var(--text3); }
.users-table {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius2);
  overflow: hidden;
  margin-bottom: 24px;
}
.table-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--border);
  font-family: var(--font-head);
  font-size: 16px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
table { width: 100%; border-collapse: collapse; }
th {
  padding: 12px 20px;
  text-align: left;
  font-size: 11px;
  font-family: var(--font-mono);
  color: var(--text3);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  border-bottom: 1px solid var(--border);
  background: var(--bg3);
}
td { padding: 14px 20px; font-size: 14px; border-bottom: 1px solid var(--border); color: var(--text2); }
tr:last-child td { border-bottom: none; }
tr:hover td { background: rgba(255,255,255,0.02); }

@media (max-width: 768px) {
  .admin-stats-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
