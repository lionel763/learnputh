# LearnPath — Vue 3 Edition

A full rebuild of the LearnPath platform using **Vue 3 (Composition API)** + **Vite** + **Chart.js**.

---

## 🗂️ Project Structure

```
learnpath-vue/
├── index.html               # App entry point
├── vite.config.js           # Vite + Vue plugin config
├── package.json
└── src/
    ├── main.js              # Vue app bootstrap
    ├── App.vue              # Root component — routing & state
    ├── style.css            # Global CSS variables & shared styles
    ├── data/
    │   └── courses.js       # All course/lesson/quiz data
    ├── composables/
    │   └── useStorage.js    # localStorage helpers (users, progress)
    ├── components/
    │   ├── AuthOverlay.vue  # Login / Sign-up modal
    │   ├── Navbar.vue       # Top navigation bar
    │   └── CourseCard.vue   # Reusable course card
    └── views/
        ├── HomePage.vue     # Dashboard / hero
        ├── CoursesPage.vue  # Filterable course catalog
        ├── CourseDetailPage.vue  # Course info + lesson list
        ├── LessonPage.vue   # Lesson content reader
        ├── QuizPage.vue     # Interactive quiz
        ├── ResultsPage.vue  # Score ring + grade display
        ├── ProgressPage.vue # Chart.js analytics
        └── AdminPage.vue    # Admin panel + user table
```

---

## 🚀 How to Run

### Prerequisites
- **Node.js** v18 or later — [download here](https://nodejs.org)

### Steps

```bash
# 1. Enter the project folder
cd learnpath-vue

# 2. Install dependencies (only needed once)
npm install

# 3. Start the dev server
npm run dev
```

Then open your browser at **http://localhost:5173**

---

## 🔐 Default Admin Login

| Field    | Value                  |
|----------|------------------------|
| Email    | `admin@learnpath.io`   |
| Password | `Admin@LP2024!`        |

Student accounts are created via the Sign Up form.

---

## 🏗️ Build for Production

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

---

## 🧠 Vue 3 Concepts Used

| Concept                  | Where                          |
|--------------------------|-------------------------------|
| `<script setup>`         | All components                 |
| `ref` / `reactive`       | App.vue state management       |
| `computed`               | Filtered courses, stats, grade |
| `watch`                  | Progress chart re-rendering    |
| `onMounted/onUnmounted`  | Chart.js lifecycle             |
| `v-model`                | Auth forms, search filter      |
| `emit` / `defineEmits`   | Child → parent communication   |
| `defineProps`            | Typed prop declarations        |
| `:deep()` CSS selector   | Styling v-html lesson content  |
