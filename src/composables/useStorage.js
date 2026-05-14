import { ADMIN_EMAIL, ADMIN_PASS, ADMIN_NAME } from '../data/courses.js'

export function useStorage() {
  function getUsers() {
    return JSON.parse(localStorage.getItem('lp_users') || '[]')
  }
  function saveUsers(users) {
    localStorage.setItem('lp_users', JSON.stringify(users))
  }
  function getProgress(uid) {
    return JSON.parse(localStorage.getItem(`lp_progress_${uid}`) || '{"lessons":{},"quizzes":[],"scores":{}}')
  }
  function saveProgress(uid, p) {
    localStorage.setItem(`lp_progress_${uid}`, JSON.stringify(p))
  }

  // Seed admin
  const users = getUsers()
  if (!users.find(u => u.email === ADMIN_EMAIL)) {
    users.push({
      id: 'admin',
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      password: ADMIN_PASS,
      role: 'admin',
      joined: new Date().toISOString()
    })
    saveUsers(users)
  }

  return { getUsers, saveUsers, getProgress, saveProgress }
}
