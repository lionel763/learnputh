<template>
  <div class="page-anim" v-if="result">
    <div class="results-container">
      <div class="results-score-ring">
        <svg viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="54" fill="none" stroke="var(--border)" stroke-width="8"/>
          <circle cx="60" cy="60" r="54" fill="none" :stroke="gradeColor" stroke-width="8"
            :stroke-dasharray="circumference" :stroke-dashoffset="dashOffset"
            stroke-linecap="round" style="transition:stroke-dashoffset 1s ease"/>
        </svg>
        <div class="results-score-num">
          <div class="num">{{ pct }}</div>
          <div class="pct">/ 100</div>
        </div>
      </div>

      <div class="results-grade" :style="{ color: gradeColor }">{{ grade }}</div>
      <div class="results-message">{{ message }}</div>

      <div class="results-breakdown">
        <div class="rb-item">
          <div class="rb-num" style="color:var(--green)">{{ result.score }}</div>
          <div class="rb-label">Correct</div>
        </div>
        <div class="rb-item">
          <div class="rb-num" style="color:var(--red)">{{ result.total - result.score }}</div>
          <div class="rb-label">Incorrect</div>
        </div>
        <div class="rb-item">
          <div class="rb-num" style="color:var(--accent)">{{ result.total }}</div>
          <div class="rb-label">Total</div>
        </div>
      </div>

      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="btn-outline" @click="$emit('retake')">Retake Quiz</button>
        <button class="btn-accent" @click="$emit('navigate', 'progress')">View Progress</button>
        <button class="btn-outline" @click="$emit('navigate', 'courses')">More Courses</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ result: Object })
defineEmits(['retake', 'navigate'])

const pct = computed(() => props.result ? Math.round((props.result.score / props.result.total) * 100) : 0)
const circumference = 2 * Math.PI * 54
const dashOffset = computed(() => circumference - (pct.value / 100) * circumference)

const gradeColor = computed(() => {
  if (pct.value >= 90) return 'var(--green)'
  if (pct.value >= 70) return 'var(--accent)'
  if (pct.value >= 50) return 'var(--gold)'
  return 'var(--red)'
})

const grade = computed(() => {
  if (pct.value >= 90) return 'A'
  if (pct.value >= 80) return 'B'
  if (pct.value >= 70) return 'C'
  if (pct.value >= 60) return 'D'
  return 'F'
})

const message = computed(() => {
  if (pct.value >= 90) return '🏆 Outstanding! You mastered this topic.'
  if (pct.value >= 70) return '✅ Great job! Keep up the momentum.'
  if (pct.value >= 50) return '📚 Good effort — review and try again!'
  return '💪 Keep studying — you\'ve got this!'
})
</script>

<style scoped>
.page-anim { animation: pageIn 0.4s ease; position: relative; z-index: 1; }
.results-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 50px 40px;
  text-align: center;
}
.results-score-ring {
  width: 160px; height: 160px;
  margin: 0 auto 32px;
  position: relative;
}
.results-score-ring svg {
  transform: rotate(-90deg);
  width: 100%; height: 100%;
}
.results-score-num {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.results-score-num .num {
  font-family: var(--font-head);
  font-size: 40px;
  font-weight: 800;
  color: var(--text);
}
.results-score-num .pct { font-size: 13px; color: var(--text3); font-family: var(--font-mono); }
.results-grade {
  display: inline-block;
  font-family: var(--font-head);
  font-size: 52px;
  font-weight: 800;
  margin-bottom: 12px;
}
.results-message { font-size: 18px; color: var(--text2); margin-bottom: 40px; }
.results-breakdown {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 40px;
}
.rb-item {
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
}
.rb-num { font-family: var(--font-head); font-size: 28px; font-weight: 800; margin-bottom: 4px; }
.rb-label { font-size: 12px; color: var(--text3); font-family: var(--font-mono); }
</style>
