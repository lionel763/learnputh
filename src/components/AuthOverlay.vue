<template>
  <div class="auth-overlay">
    <div class="auth-container">
      <div class="auth-logo">
        <div class="logo-mark">
          <div class="logo-icon">📚</div>
          <h1>LearnPath</h1>
        </div>
        <p>// structured learning &amp; assessment platform</p>
      </div>

      <div class="auth-card">
        <div class="auth-tabs">
          <button class="auth-tab" :class="{ active: tab === 'login' }" @click="tab = 'login'">Sign In</button>
          <button class="auth-tab" :class="{ active: tab === 'signup' }" @click="tab = 'signup'">Create Account</button>
        </div>

        <!-- LOGIN -->
        <div v-if="tab === 'login'" class="auth-form">
          <div v-if="loginError" class="form-error">{{ loginError }}</div>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" v-model="loginEmail" placeholder="you@example.com" @keyup.enter="handleLogin" />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" v-model="loginPass" placeholder="••••••••" @keyup.enter="handleLogin" />
          </div>
          <button class="btn-primary" @click="handleLogin">Sign In →</button>
          <div class="auth-msg">
            No account? <a @click="tab = 'signup'">Create one here</a>
          </div>
        </div>

        <!-- SIGNUP -->
        <div v-if="tab === 'signup'" class="auth-form">
          <div v-if="signupError" class="form-error">{{ signupError }}</div>
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" v-model="signupName" placeholder="Your full name" />
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" v-model="signupEmail" placeholder="you@example.com" />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" v-model="signupPass" placeholder="Min. 6 characters" />
          </div>
          <div class="form-group">
            <label>Confirm Password</label>
            <input type="password" v-model="signupPass2" placeholder="Repeat password" @keyup.enter="handleSignup" />
          </div>
          <button class="btn-primary" @click="handleSignup">Create Account →</button>
          <div class="auth-msg">
            Already have one? <a @click="tab = 'login'">Sign in</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useStorage } from '../composables/useStorage.js'

const props = defineProps({ initialTab: { type: String, default: 'login' } })
const emit = defineEmits(['login'])
const { getUsers, saveUsers } = useStorage()

const tab = ref(props.initialTab)
const loginEmail = ref('')
const loginPass = ref('')
const loginError = ref('')
const signupName = ref('')
const signupEmail = ref('')
const signupPass = ref('')
const signupPass2 = ref('')
const signupError = ref('')

function handleLogin() {
  loginError.value = ''
  const users = getUsers()
  const user = users.find(u => u.email === loginEmail.value && u.password === loginPass.value)
  if (!user) { loginError.value = 'Invalid email or password.'; return }
  emit('login', user)
}

function handleSignup() {
  signupError.value = ''
  if (!signupName.value.trim()) { signupError.value = 'Please enter your name.'; return }
  if (!signupEmail.value.includes('@')) { signupError.value = 'Please enter a valid email.'; return }
  if (signupPass.value.length < 6) { signupError.value = 'Password must be at least 6 characters.'; return }
  if (signupPass.value !== signupPass2.value) { signupError.value = 'Passwords do not match.'; return }
  const users = getUsers()
  if (users.find(u => u.email === signupEmail.value)) { signupError.value = 'Email already registered.'; return }
  const user = {
    id: 'u_' + Date.now(),
    name: signupName.value.trim(),
    email: signupEmail.value,
    password: signupPass.value,
    role: 'student',
    joined: new Date().toISOString()
  }
  users.push(user)
  saveUsers(users)
  emit('login', user)
}
</script>

<style scoped>
.auth-overlay {
  position: fixed;
  inset: 0;
  background: rgba(4,8,12,0.97);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(20px);
}
.auth-container {
  width: 100%;
  max-width: 460px;
  padding: 20px;
  animation: fadeUp 0.6s ease;
}
.auth-logo { text-align: center; margin-bottom: 40px; }
.logo-mark {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}
.logo-icon {
  width: 48px; height: 48px;
  background: linear-gradient(135deg, var(--accent), var(--purple));
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  box-shadow: 0 0 30px rgba(0,212,255,0.3);
}
.auth-logo h1 {
  font-family: var(--font-head);
  font-size: 28px;
  font-weight: 800;
  background: linear-gradient(135deg, var(--text), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.auth-logo p {
  color: var(--text3);
  font-size: 14px;
  font-family: var(--font-mono);
  letter-spacing: 0.05em;
}
.auth-card {
  background: var(--bg2);
  border: 1px solid var(--border2);
  border-radius: var(--radius2);
  padding: 40px;
  box-shadow: var(--shadow), var(--glow);
  position: relative;
  overflow: hidden;
}
.auth-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
}
.auth-tabs {
  display: flex;
  background: var(--bg3);
  border-radius: var(--radius);
  padding: 4px;
  margin-bottom: 32px;
  gap: 4px;
}
.auth-tab {
  flex: 1;
  padding: 10px;
  background: none;
  border: none;
  color: var(--text3);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border-radius: 9px;
  transition: all 0.25s;
}
.auth-tab.active {
  background: var(--surface);
  color: var(--accent);
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
}
.auth-form { animation: fadeUp 0.3s ease; }
.auth-msg {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: var(--text3);
}
.auth-msg a {
  color: var(--accent);
  text-decoration: none;
  font-weight: 500;
  cursor: pointer;
}
</style>
