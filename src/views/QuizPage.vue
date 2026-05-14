<template>
  <div class="page-anim" v-if="course">
    <div class="quiz-container">
      <button class="back-btn" @click="$emit('back')">← Back to Course</button>

      <div class="quiz-header">
        <div class="quiz-progress-header">
          <span class="quiz-progress-label">Question {{ current + 1 }} of {{ questions.length }}</span>
          <span class="quiz-progress-label">Score: {{ score }}</span>
        </div>
        <div class="quiz-progress-track">
          <div class="quiz-progress-fill" :style="{ width: ((current + 1) / questions.length * 100) + '%' }"></div>
        </div>
      </div>

      <div class="quiz-question-card" v-if="q">
        <div class="quiz-q-num">Q{{ String(current + 1).padStart(2, '0') }}</div>
        <div class="quiz-question">{{ q.q }}</div>
        <div class="quiz-options">
          <div
            class="quiz-option"
            v-for="(opt, i) in q.options"
            :key="i"
            :class="optionClass(i)"
            @click="selectOption(i)"
          >
            <div class="option-letter">{{ ['A','B','C','D'][i] }}</div>
            {{ opt }}
          </div>
        </div>
      </div>

      <div style="display:flex;justify-content:flex-end;margin-top:20px">
        <button v-if="selected !== null && current < questions.length - 1" class="btn-accent" @click="next">Next Question →</button>
        <button v-if="selected !== null && current === questions.length - 1" class="btn-accent" @click="finish">See Results →</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({ course: Object })
const emit = defineEmits(['back', 'finish'])

const questions = computed(() => props.course?.quiz || [])
const current = ref(0)
const score = ref(0)
const selected = ref(null)
const answered = ref(false)

const q = computed(() => questions.value[current.value])

function optionClass(i) {
  if (!answered.value) return selected.value === i ? 'selected' : ''
  if (i === q.value.answer) return 'correct'
  if (selected.value === i && i !== q.value.answer) return 'wrong'
  return ''
}

function selectOption(i) {
  if (answered.value) return
  selected.value = i
  answered.value = true
  if (i === q.value.answer) score.value++
}

function next() {
  current.value++
  selected.value = null
  answered.value = false
}

function finish() {
  emit('finish', {
    score: score.value,
    total: questions.value.length,
    courseId: props.course.id,
    courseName: props.course.title,
  })
}
</script>

<style scoped>
.page-anim { animation: pageIn 0.4s ease; position: relative; z-index: 1; }
.quiz-container { max-width: 700px; margin: 0 auto; padding: 50px 40px; }
.quiz-header { margin-bottom: 32px; }
.quiz-progress-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.quiz-progress-label { font-size: 13px; color: var(--text3); font-family: var(--font-mono); }
.quiz-progress-track { height: 4px; background: var(--border); border-radius: 4px; overflow: hidden; margin-bottom: 24px; }
.quiz-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent), var(--purple));
  border-radius: 4px;
  transition: width 0.4s ease;
}
.quiz-question-card {
  background: var(--bg2);
  border: 1px solid var(--border2);
  border-radius: var(--radius2);
  padding: 36px;
  margin-bottom: 20px;
}
.quiz-q-num {
  font-size: 12px;
  font-family: var(--font-mono);
  color: var(--accent);
  letter-spacing: 0.06em;
  margin-bottom: 12px;
}
.quiz-question {
  font-family: var(--font-head);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
  margin-bottom: 28px;
}
.quiz-options { display: grid; gap: 10px; }
.quiz-option {
  padding: 14px 18px;
  background: var(--bg3);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  cursor: pointer;
  transition: all 0.2s;
  font-size: 15px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.quiz-option:hover { border-color: var(--border2); background: var(--surface); }
.quiz-option.selected { border-color: var(--accent); background: rgba(0,212,255,0.08); color: var(--accent); }
.quiz-option.correct { border-color: var(--green); background: rgba(0,230,118,0.08); color: var(--green); }
.quiz-option.wrong { border-color: var(--red); background: rgba(255,71,87,0.08); color: var(--red); }
.option-letter {
  width: 28px; height: 28px;
  background: var(--border);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  font-family: var(--font-mono);
  flex-shrink: 0;
}
</style>
