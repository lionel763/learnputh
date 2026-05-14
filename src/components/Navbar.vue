<template>
  <nav class="navbar">
    <div class="nav-logo" @click="$emit('navigate', 'home')">
      <div class="logo-icon-sm">📚</div>
      Learn<span>Path</span>
    </div>
    <div class="nav-links">
      <button class="nav-btn" :class="{ active: currentPage === 'home' }" @click="$emit('navigate', 'home')">🏠 Home</button>
      <button class="nav-btn" :class="{ active: currentPage === 'courses' || currentPage === 'course-detail' }" @click="$emit('navigate', 'courses')">📖 Courses</button>
      <button class="nav-btn" :class="{ active: currentPage === 'progress' }" @click="$emit('navigate', 'progress')">📊 My Progress</button>
      <button v-if="user?.role === 'admin'" class="nav-btn" :class="{ active: currentPage === 'admin' }" @click="$emit('navigate', 'admin')">⚙️ Admin</button>
    </div>
    <div class="nav-right">
      <div class="online-dot"></div>
      <div class="user-badge">
        <div class="user-avatar">{{ userInitial }}</div>
        <span class="user-name">{{ user?.name }}</span>
      </div>
      <button class="logout-btn" @click="$emit('logout')">Sign Out</button>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  user: Object,
  currentPage: String,
})
defineEmits(['navigate', 'logout'])

const userInitial = computed(() => props.user?.name?.[0]?.toUpperCase() || 'U')
</script>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  background: rgba(8,12,16,0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
  z-index: 100;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-head);
  font-weight: 800;
  font-size: 20px;
  color: var(--text);
  cursor: pointer;
}
.nav-logo span { color: var(--accent); }
.logo-icon-sm {
  width: 34px; height: 34px;
  background: linear-gradient(135deg, var(--accent), var(--purple));
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}
.nav-links { display: flex; align-items: center; gap: 6px; }
.nav-btn {
  padding: 8px 14px;
  background: none;
  border: none;
  color: var(--text2);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
}
.nav-btn:hover { background: var(--surface); color: var(--text); }
.nav-btn.active { color: var(--accent); background: rgba(0,212,255,0.08); }
.nav-right { display: flex; align-items: center; gap: 12px; }
.user-badge {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--surface);
  border: 1px solid var(--border2);
  border-radius: 100px;
  padding: 6px 14px 6px 6px;
}
.user-avatar {
  width: 32px; height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), var(--purple));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  color: white;
  font-family: var(--font-head);
}
.user-name { font-size: 13px; font-weight: 500; color: var(--text2); }
.logout-btn {
  padding: 8px 14px;
  background: rgba(255,71,87,0.1);
  border: 1px solid rgba(255,71,87,0.2);
  border-radius: 8px;
  color: var(--red);
  font-size: 13px;
  cursor: pointer;
  font-family: var(--font-body);
  font-weight: 500;
  transition: all 0.2s;
}
.logout-btn:hover { background: rgba(255,71,87,0.2); }

@media (max-width: 768px) {
  .navbar { padding: 0 16px; }
  .nav-links { display: none; }
}
</style>
