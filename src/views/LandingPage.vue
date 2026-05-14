<template>
  <div class="landing">

    <!-- NAV -->
    <nav class="lnav">
      <div class="lnav-logo">
        <div class="lnav-icon">📚</div>
        Learn<span>Path</span>
      </div>
      <div class="lnav-links">
        <a href="#features">Features</a>
        <a href="#courses">Courses</a>
        <a href="#stats">Stats</a>
      </div>
      <div class="lnav-actions">
        <button class="lnav-signin" @click="$emit('showAuth', 'login')">Sign In</button>
        <button class="lnav-cta" @click="$emit('showAuth', 'signup')">Get Started →</button>
      </div>
    </nav>

    <!-- HERO -->
    <section class="hero">
      <div class="hero-glow"></div>
      <div class="hero-inner">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          Platform v2.0 · {{ COURSES.length }} Courses · 100% Free
        </div>
        <h1 class="hero-title">
          Master In-Demand<br>
          <span class="hero-highlight">Tech Skills</span><br>
          <span class="hero-sub">at your own pace.</span>
        </h1>
        <p class="hero-body">
          Structured learning paths, interactive quizzes, and real-time analytics —
          everything you need to level up and prove it.
        </p>
        <div class="hero-actions">
          <button class="btn-hero-primary" @click="$emit('showAuth', 'signup')">Start Learning Free →</button>
          <button class="btn-hero-ghost" @click="$emit('showAuth', 'login')">I have an account</button>
        </div>
        <div class="hero-proof">
          <div class="proof-avatars">
            <div class="avatar av1">A</div>
            <div class="avatar av2">B</div>
            <div class="avatar av3">C</div>
            <div class="avatar av4">+</div>
          </div>
          <span class="proof-text">Join hundreds of learners already enrolled</span>
        </div>
      </div>

      <div class="hero-cards">
        <div class="float-card fc1">
          <div class="fc-icon">🏗️</div>
          <div>
            <div class="fc-title">Systems Development</div>
            <div class="fc-meta">3 lessons · Beginner</div>
            <div class="fc-bar"><div class="fc-fill" style="width:72%"></div></div>
          </div>
        </div>
        <div class="float-card fc2">
          <div class="fc-icon">🗃️</div>
          <div>
            <div class="fc-title">Database &amp; SQL</div>
            <div class="fc-meta">3 lessons · Intermediate</div>
            <div class="fc-bar"><div class="fc-fill" style="width:45%"></div></div>
          </div>
        </div>
        <div class="float-card fc3">
          <div class="score-ring">
            <svg viewBox="0 0 60 60">
              <circle cx="30" cy="30" r="24" fill="none" stroke="rgba(0,212,255,0.15)" stroke-width="5"/>
              <circle cx="30" cy="30" r="24" fill="none" stroke="#00d4ff" stroke-width="5"
                stroke-dasharray="150.8" stroke-dashoffset="37.7" stroke-linecap="round"
                style="transform:rotate(-90deg);transform-origin:30px 30px"/>
            </svg>
            <div class="ring-num">75%</div>
          </div>
          <div class="fc-title" style="margin-top:8px;text-align:center">Your last quiz</div>
        </div>
      </div>
    </section>

    <!-- TOPICS STRIP -->
    <div class="topics-strip">
      <div class="topics-label">Topics covered:</div>
      <div class="topics-list">
        <span v-for="t in topics" :key="t" class="topic-pill">{{ t }}</span>
      </div>
    </div>

    <!-- FEATURES -->
    <section class="features-section" id="features">
      <div class="section-label">// Why LearnPath</div>
      <h2 class="section-heading">Everything you need.<br>Nothing you don't.</h2>
      <div class="features-grid">
        <div class="feature-card" v-for="f in features" :key="f.title">
          <div class="feature-icon">{{ f.icon }}</div>
          <div class="feature-title">{{ f.title }}</div>
          <div class="feature-desc">{{ f.desc }}</div>
        </div>
      </div>
    </section>

    <!-- COURSES PREVIEW -->
    <section class="courses-section" id="courses">
      <div class="section-label">// Course Catalog</div>
      <h2 class="section-heading">Pick your path.<br>Start today.</h2>
      <div class="preview-grid">
        <div class="preview-card" v-for="c in previewCourses" :key="c.id" @click="$emit('showAuth', 'signup')">
          <div class="preview-banner" :style="{ background: c.color }">
            <span class="preview-emoji">{{ c.icon }}</span>
          </div>
          <div class="preview-body">
            <div class="preview-cat">{{ c.category }}</div>
            <div class="preview-title">{{ c.title }}</div>
            <div class="preview-meta">
              <span class="diff-badge" :class="'diff-' + c.difficulty">{{ c.difficulty }}</span>
              <span class="preview-lessons">{{ c.lessons.length }} lessons</span>
            </div>
          </div>
        </div>
        <div class="preview-card more-card" @click="$emit('showAuth', 'signup')">
          <div class="more-inner">
            <div class="more-num">+{{ COURSES.length - previewCourses.length }}</div>
            <div class="more-label">more courses</div>
            <button class="btn-hero-primary" style="margin-top:16px;padding:10px 20px">See All →</button>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <section class="stats-section" id="stats">
      <div class="stats-inner">
        <div class="stat-block" v-for="s in statBlocks" :key="s.label">
          <div class="stat-big" :style="{ color: s.color }">{{ s.value }}</div>
          <div class="stat-desc">{{ s.label }}</div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="cta-glow"></div>
      <div class="cta-inner">
        <div class="cta-tag">Free · No credit card · Forever</div>
        <h2 class="cta-title">Ready to level up?</h2>
        <p class="cta-body">Create your account and start your first lesson in under 60 seconds.</p>
        <button class="btn-hero-primary" style="padding:16px 36px;font-size:16px" @click="$emit('showAuth', 'signup')">
          Create Free Account →
        </button>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="lfooter">
      <div class="lfooter-logo">
        <div class="lnav-icon" style="width:28px;height:28px;font-size:13px">📚</div>
        Learn<span>Path</span>
      </div>
      <div class="lfooter-copy">© 2025 LearnPath · Built for curious minds.</div>
      <div class="lfooter-links">
        <a @click="$emit('showAuth', 'login')">Sign In</a>
        <a @click="$emit('showAuth', 'signup')">Sign Up</a>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { COURSES } from '../data/courses.js'

defineEmits(['showAuth'])

const previewCourses = COURSES.slice(0, 5)

const topics = ['Systems Dev', 'SQL & Databases', 'OOP', 'Web Dev', 'Cybersecurity', 'Agile / Scrum', 'Algorithms', 'Cloud & DevOps']

const features = [
  { icon: '📖', title: 'Structured Lessons', desc: 'Every course is broken into focused lessons with rich content, code examples, and key concepts — no filler, no fluff.' },
  { icon: '🎯', title: 'Instant Quizzes', desc: 'Reinforce what you learned with multi-question quizzes after each course. See your score and grade immediately.' },
  { icon: '📊', title: 'Progress Analytics', desc: 'Track your quiz scores over time, compare performance across subjects, and monitor lesson completion with live charts.' },
  { icon: '🔐', title: 'Personal Account', desc: 'Your progress is saved to your account. Pick up exactly where you left off — any device, any time.' },
  { icon: '⚡', title: 'Self-Paced', desc: 'No deadlines, no timers, no pressure. Work through material at the speed that suits your learning style.' },
  { icon: '🏆', title: 'Grade System', desc: 'Earn grades A–F based on your quiz performance. Retake quizzes as many times as you like to improve your score.' },
]

const statBlocks = [
  { value: COURSES.length, label: 'Courses available', color: 'var(--accent)' },
  { value: COURSES.reduce((s, c) => s + c.lessons.length, 0) + '+', label: 'Lessons to explore', color: 'var(--gold)' },
  { value: COURSES.reduce((s, c) => s + c.quiz.length, 0), label: 'Quiz questions', color: 'var(--green)' },
  { value: '100%', label: 'Free forever', color: 'var(--purple)' },
]
</script>

<style scoped>
.landing {
  min-height: 100vh;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  position: relative;
  z-index: 1;
}

/* NAV */
.lnav {
  position: sticky; top: 0; z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 48px; height: 68px;
  background: rgba(8,12,16,0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
}
.lnav-logo {
  display: flex; align-items: center; gap: 10px;
  font-family: var(--font-head); font-weight: 800; font-size: 20px; color: var(--text);
}
.lnav-logo span { color: var(--accent); }
.lnav-icon {
  width: 34px; height: 34px;
  background: linear-gradient(135deg, var(--accent), var(--purple));
  border-radius: 9px; display: flex; align-items: center; justify-content: center; font-size: 16px;
}
.lnav-links { display: flex; gap: 32px; }
.lnav-links a { color: var(--text3); text-decoration: none; font-size: 14px; font-weight: 500; transition: color 0.2s; cursor: pointer; }
.lnav-links a:hover { color: var(--text); }
.lnav-actions { display: flex; align-items: center; gap: 10px; }
.lnav-signin {
  padding: 8px 18px; background: none; border: 1px solid var(--border2);
  border-radius: 8px; color: var(--text2); font-size: 14px; font-weight: 500;
  cursor: pointer; font-family: var(--font-body); transition: all 0.2s;
}
.lnav-signin:hover { border-color: var(--text2); color: var(--text); }
.lnav-cta {
  padding: 8px 18px;
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  border: none; border-radius: 8px; color: var(--bg);
  font-size: 14px; font-weight: 700; cursor: pointer; font-family: var(--font-head); transition: all 0.2s;
}
.lnav-cta:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(0,212,255,0.3); }

/* HERO */
.hero {
  position: relative;
  display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 60px;
  max-width: 1200px; margin: 0 auto; padding: 100px 48px 80px;
}
.hero-glow {
  position: absolute; top: -100px; left: -100px; width: 600px; height: 600px;
  background: radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%);
  pointer-events: none;
}
.hero-badge {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(0,212,255,0.07); border: 1px solid rgba(0,212,255,0.2);
  border-radius: 100px; padding: 6px 16px;
  font-size: 12px; color: var(--accent); font-family: var(--font-mono); letter-spacing: 0.04em;
  margin-bottom: 28px;
}
.badge-dot { width: 6px; height: 6px; background: var(--green); border-radius: 50%; animation: pulse 2s infinite; }
.hero-title {
  font-family: var(--font-head); font-size: clamp(40px, 4.5vw, 68px);
  font-weight: 800; line-height: 1.05; margin-bottom: 22px;
}
.hero-highlight {
  background: linear-gradient(135deg, var(--accent), var(--purple));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
}
.hero-sub { color: var(--gold); }
.hero-body { font-size: 17px; color: var(--text2); line-height: 1.75; max-width: 480px; margin-bottom: 36px; }
.hero-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 36px; }
.btn-hero-primary {
  padding: 14px 28px;
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  border: none; border-radius: var(--radius); color: var(--bg);
  font-family: var(--font-head); font-size: 15px; font-weight: 700;
  cursor: pointer; transition: all 0.2s; display: inline-block;
}
.btn-hero-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(0,212,255,0.35); }
.btn-hero-ghost {
  padding: 14px 28px; background: none; border: 1px solid var(--border2);
  border-radius: var(--radius); color: var(--text2); font-family: var(--font-body);
  font-size: 15px; font-weight: 500; cursor: pointer; transition: all 0.2s;
}
.btn-hero-ghost:hover { border-color: var(--text2); color: var(--text); }
.hero-proof { display: flex; align-items: center; gap: 12px; }
.proof-avatars { display: flex; }
.avatar {
  width: 32px; height: 32px; border-radius: 50%; border: 2px solid var(--bg);
  display: flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700; font-family: var(--font-head); color: white;
  margin-left: -8px;
}
.avatar:first-child { margin-left: 0; }
.av1 { background: linear-gradient(135deg, #00d4ff, #a855f7); }
.av2 { background: linear-gradient(135deg, #f4c430, #ff4757); }
.av3 { background: linear-gradient(135deg, #00e676, #00d4ff); }
.av4 { background: var(--surface2); color: var(--text3); font-size: 12px; }
.proof-text { font-size: 13px; color: var(--text3); font-family: var(--font-mono); }

/* FLOATING CARDS */
.hero-cards { position: relative; display: flex; flex-direction: column; gap: 16px; }
.float-card {
  background: var(--bg2); border: 1px solid var(--border2); border-radius: var(--radius2);
  padding: 18px 22px; display: flex; align-items: center; gap: 14px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.4);
  animation: floatY 4s ease-in-out infinite;
}
.fc1 { width: 280px; animation-delay: 0s; }
.fc2 { width: 260px; animation-delay: 1.3s; margin-left: 40px; }
.fc3 { width: 160px; animation-delay: 0.7s; margin-left: 20px; flex-direction: column; align-items: center; }
@keyframes floatY {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
.fc-icon { font-size: 32px; flex-shrink: 0; }
.fc-title { font-size: 14px; font-weight: 600; margin-bottom: 3px; }
.fc-meta { font-size: 11px; color: var(--text3); font-family: var(--font-mono); margin-bottom: 10px; }
.fc-bar { height: 4px; background: var(--border); border-radius: 4px; overflow: hidden; width: 140px; }
.fc-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--purple)); border-radius: 4px; }
.score-ring { position: relative; width: 60px; height: 60px; }
.score-ring svg { width: 100%; height: 100%; }
.ring-num {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  font-family: var(--font-head); font-size: 14px; font-weight: 800; color: var(--accent);
}

/* TOPICS STRIP */
.topics-strip {
  display: flex; align-items: center; gap: 20px;
  max-width: 1200px; margin: 0 auto; padding: 0 48px 60px; flex-wrap: wrap;
}
.topics-label { font-size: 12px; font-family: var(--font-mono); color: var(--text3); letter-spacing: 0.06em; white-space: nowrap; }
.topics-list { display: flex; gap: 8px; flex-wrap: wrap; }
.topic-pill {
  padding: 5px 14px; background: var(--bg2); border: 1px solid var(--border);
  border-radius: 100px; font-size: 12px; color: var(--text2); font-family: var(--font-mono);
}

/* SHARED SECTION */
.section-label { font-size: 12px; font-family: var(--font-mono); color: var(--accent); letter-spacing: 0.08em; margin-bottom: 14px; }
.section-heading { font-family: var(--font-head); font-size: clamp(28px, 3vw, 44px); font-weight: 800; line-height: 1.15; margin-bottom: 50px; }

/* FEATURES */
.features-section { max-width: 1200px; margin: 0 auto; padding: 0 48px 90px; }
.features-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
.feature-card {
  background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius2);
  padding: 28px; transition: all 0.3s;
}
.feature-card:hover { border-color: rgba(0,212,255,0.3); transform: translateY(-3px); box-shadow: 0 20px 40px rgba(0,0,0,0.2); }
.feature-icon { font-size: 28px; margin-bottom: 14px; }
.feature-title { font-family: var(--font-head); font-size: 17px; font-weight: 700; margin-bottom: 10px; }
.feature-desc { font-size: 14px; color: var(--text2); line-height: 1.7; }

/* COURSES PREVIEW */
.courses-section { max-width: 1200px; margin: 0 auto; padding: 0 48px 90px; }
.preview-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 16px; }
.preview-card {
  background: var(--bg2); border: 1px solid var(--border); border-radius: var(--radius2);
  overflow: hidden; cursor: pointer; transition: all 0.3s;
}
.preview-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.3); border-color: var(--border2); }
.preview-banner { height: 100px; display: flex; align-items: center; justify-content: center; position: relative; }
.preview-banner::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, var(--bg2)); }
.preview-emoji { font-size: 36px; position: relative; z-index: 1; }
.preview-body { padding: 14px 16px; }
.preview-cat { font-size: 10px; font-family: var(--font-mono); color: var(--accent); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 5px; }
.preview-title { font-family: var(--font-head); font-size: 14px; font-weight: 700; line-height: 1.3; margin-bottom: 10px; }
.preview-meta { display: flex; align-items: center; gap: 8px; }
.diff-badge { font-size: 10px; padding: 2px 8px; border-radius: 100px; font-family: var(--font-mono); font-weight: 500; }
.diff-beginner { background: rgba(0,230,118,0.1); color: var(--green); border: 1px solid rgba(0,230,118,0.2); }
.diff-intermediate { background: rgba(244,196,48,0.1); color: var(--gold); border: 1px solid rgba(244,196,48,0.2); }
.diff-advanced { background: rgba(255,71,87,0.1); color: var(--red); border: 1px solid rgba(255,71,87,0.2); }
.preview-lessons { font-size: 11px; color: var(--text3); font-family: var(--font-mono); }
.more-card { display: flex; align-items: center; justify-content: center; border-style: dashed; border-color: var(--border2); min-height: 200px; }
.more-inner { text-align: center; }
.more-num { font-family: var(--font-head); font-size: 48px; font-weight: 800; color: var(--accent); line-height: 1; }
.more-label { font-size: 13px; color: var(--text3); font-family: var(--font-mono); margin-top: 4px; }

/* STATS */
.stats-section { background: var(--bg2); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); margin-bottom: 90px; }
.stats-inner {
  display: grid; grid-template-columns: repeat(4, 1fr);
  max-width: 1200px; margin: 0 auto; padding: 0 48px;
}
.stat-block { padding: 50px 20px; text-align: center; border-right: 1px solid var(--border); }
.stat-block:last-child { border-right: none; }
.stat-big { font-family: var(--font-head); font-size: 52px; font-weight: 800; line-height: 1; margin-bottom: 10px; }
.stat-desc { font-size: 14px; color: var(--text3); font-family: var(--font-mono); }

/* CTA */
.cta-section { position: relative; max-width: 900px; margin: 0 auto 90px; padding: 0 48px; text-align: center; }
.cta-glow {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  width: 500px; height: 300px;
  background: radial-gradient(ellipse, rgba(0,212,255,0.08) 0%, transparent 70%);
  pointer-events: none;
}
.cta-inner {
  background: var(--bg2); border: 1px solid var(--border2); border-radius: var(--radius2);
  padding: 70px 60px; position: relative;
}
.cta-inner::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent), var(--purple), transparent);
}
.cta-tag {
  display: inline-block; font-size: 12px; font-family: var(--font-mono); color: var(--green);
  background: rgba(0,230,118,0.07); border: 1px solid rgba(0,230,118,0.2);
  border-radius: 100px; padding: 4px 16px; margin-bottom: 22px;
}
.cta-title { font-family: var(--font-head); font-size: clamp(28px, 3vw, 44px); font-weight: 800; margin-bottom: 16px; }
.cta-body { font-size: 16px; color: var(--text2); margin-bottom: 32px; line-height: 1.7; }

/* FOOTER */
.lfooter {
  border-top: 1px solid var(--border); padding: 28px 48px;
  display: flex; align-items: center; justify-content: space-between;
  max-width: 1200px; margin: 0 auto;
}
.lfooter-logo { display: flex; align-items: center; gap: 8px; font-family: var(--font-head); font-weight: 800; font-size: 16px; color: var(--text2); }
.lfooter-logo span { color: var(--accent); }
.lfooter-copy { font-size: 13px; color: var(--text3); font-family: var(--font-mono); }
.lfooter-links { display: flex; gap: 20px; }
.lfooter-links a { font-size: 13px; color: var(--text3); cursor: pointer; transition: color 0.2s; }
.lfooter-links a:hover { color: var(--accent); }

/* RESPONSIVE */
@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; padding: 60px 24px 40px; }
  .hero-cards { display: none; }
  .lnav { padding: 0 24px; }
  .lnav-links { display: none; }
  .features-section, .courses-section { padding: 0 24px 60px; }
  .topics-strip { padding: 0 24px 40px; }
  .stats-inner { grid-template-columns: repeat(2, 1fr); padding: 0 24px; }
  .stat-block:nth-child(2) { border-right: none; }
  .cta-section { padding: 0 24px; }
  .cta-inner { padding: 40px 24px; }
  .lfooter { flex-direction: column; gap: 16px; text-align: center; padding: 28px 24px; }
}
</style>
