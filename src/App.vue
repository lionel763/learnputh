<template>
  <div>
    <!-- Landing Page (shown before login) -->
    <LandingPage v-if="!currentUser && !showingAuth" @showAuth="openAuth" />

    <!-- Auth Overlay -->
    <AuthOverlay v-if="!currentUser && showingAuth" :initialTab="authTab" @login="handleLogin" />

    <!-- Main App -->
    <div v-if="currentUser" style="position:relative;z-index:1">
      <Navbar
        :user="currentUser"
        :currentPage="page"
        @navigate="navigate"
        @logout="handleLogout"
      />

      <HomePage
        v-if="page === 'home'"
        :user="currentUser"
        :progress="progress"
        @navigate="navigate"
        @openCourse="openCourse"
      />

      <CoursesPage
        v-else-if="page === 'courses'"
        :progress="progress"
        @openCourse="openCourse"
      />

      <CourseDetailPage
        v-else-if="page === 'course-detail'"
        :course="activeCourse"
        :progress="progress"
        @back="navigate('courses')"
        @openLesson="openLesson"
        @startQuiz="startQuiz"
      />

      <LessonPage
        v-else-if="page === 'lesson'"
        :course="activeCourse"
        :lesson="activeLesson"
        :idx="activeLessonIdx"
        @back="navigate('course-detail')"
        @prevLesson="prevLesson"
        @markDoneAndNext="markDoneAndNext"
      />

      <QuizPage
        v-else-if="page === 'quiz'"
        :key="quizKey"
        :course="activeCourse"
        @back="navigate('course-detail')"
        @finish="finishQuiz"
      />

      <ResultsPage
        v-else-if="page === 'results'"
        :result="quizResult"
        @retake="startQuiz(activeCourse)"
        @navigate="navigate"
      />

      <ProgressPage
        v-else-if="page === 'progress'"
        :user="currentUser"
        :progress="progress"
      />

      <AdminPage
        v-else-if="page === 'admin' && currentUser.role === 'admin'"
      />
    </div>

    <!-- Toast -->
    <div class="toast" :class="[toast.type, { show: toast.visible }]">{{ toast.msg }}</div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useStorage } from './composables/useStorage.js'
import LandingPage from './views/LandingPage.vue'
import AuthOverlay from './components/AuthOverlay.vue'
import Navbar from './components/Navbar.vue'
import HomePage from './views/HomePage.vue'
import CoursesPage from './views/CoursesPage.vue'
import CourseDetailPage from './views/CourseDetailPage.vue'
import LessonPage from './views/LessonPage.vue'
import QuizPage from './views/QuizPage.vue'
import ResultsPage from './views/ResultsPage.vue'
import ProgressPage from './views/ProgressPage.vue'
import AdminPage from './views/AdminPage.vue'

const { getProgress, saveProgress } = useStorage()

const currentUser = ref(null)
const showingAuth = ref(false)
const authTab = ref('login')
const page = ref('home')
const activeCourse = ref(null)
const activeLesson = ref(null)
const activeLessonIdx = ref(0)
const quizResult = ref(null)
const quizKey = ref(0)
const progress = ref({})

const toast = reactive({ msg: '', type: 'success', visible: false })
let toastTimer = null

function showToast(msg, type = 'success') {
  toast.msg = msg
  toast.type = type
  toast.visible = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.visible = false }, 3500)
}

function openAuth(tab = 'login') {
  authTab.value = tab
  showingAuth.value = true
}

function handleLogin(user) {
  currentUser.value = user
  showingAuth.value = false
  progress.value = getProgress(user.id)
  page.value = 'home'
  showToast(`Welcome back, ${user.name}! 👋`)
}

function handleLogout() {
  currentUser.value = null
  showingAuth.value = false
  page.value = 'home'
}

function navigate(p) {
  page.value = p
  if (p === 'progress') {
    progress.value = getProgress(currentUser.value.id)
  }
  window.scrollTo(0, 0)
}

function openCourse(course) {
  activeCourse.value = course
  navigate('course-detail')
}

function openLesson({ course, lesson, idx }) {
  activeCourse.value = course
  activeLesson.value = lesson
  activeLessonIdx.value = idx
  navigate('lesson')
}

function prevLesson() {
  const idx = activeLessonIdx.value - 1
  if (idx >= 0) {
    activeLesson.value = activeCourse.value.lessons[idx]
    activeLessonIdx.value = idx
  }
}

function markDoneAndNext() {
  const p = getProgress(currentUser.value.id)
  if (!p.lessons) p.lessons = {}
  p.lessons[`${activeCourse.value.id}_${activeLesson.value.id}`] = true
  saveProgress(currentUser.value.id, p)
  progress.value = p
  showToast('Lesson completed! ✅')

  const nextIdx = activeLessonIdx.value + 1
  if (nextIdx < activeCourse.value.lessons.length) {
    activeLesson.value = activeCourse.value.lessons[nextIdx]
    activeLessonIdx.value = nextIdx
  } else {
    startQuiz(activeCourse.value)
  }
}

function startQuiz(course) {
  activeCourse.value = course
  quizKey.value++
  navigate('quiz')
}

function finishQuiz({ score, total, courseId, courseName }) {
  const pct = Math.round((score / total) * 100)
  const p = getProgress(currentUser.value.id)
  if (!p.quizzes) p.quizzes = []
  if (!p.scores) p.scores = {}
  p.quizzes.push({ score: pct, courseId, courseName, date: new Date().toISOString() })
  if (!p.scores[courseId] || pct > p.scores[courseId]) p.scores[courseId] = pct
  saveProgress(currentUser.value.id, p)
  progress.value = p

  quizResult.value = { score, total, pct }
  showToast(`Quiz done! You scored ${pct}% 🎯`)
  navigate('results')
}
</script>
