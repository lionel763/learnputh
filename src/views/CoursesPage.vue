<template>
  <div class="page-anim">
    <div class="section" style="padding-top:50px">
      <div class="section-header">
        <div class="section-title"><div class="dot"></div> All Courses</div>
        <div style="font-size:13px;color:var(--text3);font-family:var(--font-mono)">{{ filtered.length }} courses</div>
      </div>
      <div class="filter-bar">
        <input class="filter-input" v-model="search" placeholder="🔍  Search courses..." />
        <button class="filter-chip" :class="{ active: filter === 'all' }" @click="filter = 'all'">All</button>
        <button class="filter-chip" :class="{ active: filter === 'beginner' }" @click="filter = 'beginner'">Beginner</button>
        <button class="filter-chip" :class="{ active: filter === 'intermediate' }" @click="filter = 'intermediate'">Intermediate</button>
        <button class="filter-chip" :class="{ active: filter === 'advanced' }" @click="filter = 'advanced'">Advanced</button>
      </div>
      <div class="courses-grid">
        <CourseCard
          v-for="course in filtered"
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
import { ref, computed } from 'vue'
import CourseCard from '../components/CourseCard.vue'
import { COURSES } from '../data/courses.js'

defineProps({ progress: Object })
defineEmits(['openCourse'])

const search = ref('')
const filter = ref('all')

const filtered = computed(() => {
  return COURSES.filter(c => {
    const matchDiff = filter.value === 'all' || c.difficulty === filter.value
    const matchSearch = !search.value || c.title.toLowerCase().includes(search.value.toLowerCase()) || c.desc.toLowerCase().includes(search.value.toLowerCase())
    return matchDiff && matchSearch
  })
})
</script>

<style scoped>
.page-anim { animation: pageIn 0.4s ease; position: relative; z-index: 1; }
.filter-bar { display: flex; gap: 10px; margin-bottom: 28px; flex-wrap: wrap; }
.filter-input {
  flex: 1;
  min-width: 200px;
  padding: 10px 16px;
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 14px;
  outline: none;
  transition: all 0.2s;
}
.filter-input:focus { border-color: var(--accent); }
.filter-input::placeholder { color: var(--text3); }
.filter-chip {
  padding: 10px 16px;
  background: var(--bg2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text2);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  font-family: var(--font-body);
}
.filter-chip:hover, .filter-chip.active {
  background: rgba(0,212,255,0.1);
  border-color: var(--accent);
  color: var(--accent);
}
</style>
