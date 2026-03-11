<script setup>
import ProjectCarousel from './components/ProjectCarousel.vue'
</script>

<template>
  <!-- ═══════════════════════════════════ HERO ═══════════════════════════════════ -->
  <header class="hero">
    <div class="hero-glow"></div>
    <div class="hero-content">
      <div class="brand">
        <div class="brand-icon">TC</div>
        <div>
          <h1 class="brand-name">Tech Champ</h1>
          <p class="brand-tagline">Turning ideas into production-ready software</p>
        </div>
      </div>

      <p class="hero-desc">
        We are a team of software engineers based in the Philippines, specialising in
        full-stack web development, mobile apps, cloud infrastructure, and database engineering.
      </p>

    </div>
  </header>

  <!-- ══════════════════════════════ PROJECTS SECTION ═══════════════════════════ -->
  <main class="projects-section">
    <div class="section-header">
      <span class="section-label">Our Work</span>
      <h2 class="section-title">Projects</h2>
      <p class="section-sub">
        A showcase of the products we've built and shipped across fintech, e-commerce,
        property management, healthcare, and more.
      </p>
    </div>

    <ProjectCarousel />
  </main>

  <!-- ══════════════════════════════════ FOOTER ════════════════════════════════════ -->
  <footer class="site-footer">
    <span>© {{ new Date().getFullYear() }} Tech Champ · All rights reserved</span>
  </footer>
</template>

<style scoped>
/* ── hero ── */
.hero {
  position: relative;
  overflow: hidden;
  padding: 5rem 2rem 4rem;
  text-align: center;
}

.hero-glow {
  position: absolute;
  inset: -60px;
  background: radial-gradient(ellipse 70% 50% at 50% 0%, rgba(99,102,241,0.25) 0%, transparent 70%);
  pointer-events: none;
}

.hero-content {
  position: relative;
  max-width: 860px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.brand-icon {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  display: grid;
  place-items: center;
  font-weight: 900;
  font-size: 1.2rem;
  color: #fff;
  letter-spacing: 0.03em;
  box-shadow: 0 4px 20px rgba(99,102,241,0.4);
  flex-shrink: 0;
}

.brand-name {
  font-size: clamp(1.8rem, 5vw, 3rem);
  font-weight: 900;
  color: #f1f5f9;
  margin: 0;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.brand-tagline {
  font-size: 0.9rem;
  color: #94a3b8;
  margin: 0.2rem 0 0;
}

.hero-desc {
  max-width: 640px;
  font-size: 0.95rem;
  color: #94a3b8;
  line-height: 1.7;
  margin: 0;
}


/* ── projects section ── */
.projects-section {
  padding: 2rem 2rem 4rem;
  max-width: 1300px;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}

.section-header {
  text-align: center;
  margin-bottom: 2.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.section-label {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #6366f1;
}

.section-title {
  font-size: clamp(1.6rem, 4vw, 2.5rem);
  font-weight: 900;
  color: #f1f5f9;
  margin: 0;
  letter-spacing: -0.02em;
}

.section-sub {
  max-width: 560px;
  font-size: 0.88rem;
  color: #64748b;
  line-height: 1.65;
  margin: 0;
}

/* ── footer ── */
.site-footer {
  text-align: center;
  padding: 1.5rem 1rem;
  font-size: 0.78rem;
  color: #475569;
  border-top: 1px solid rgba(255,255,255,0.06);
}
</style>
