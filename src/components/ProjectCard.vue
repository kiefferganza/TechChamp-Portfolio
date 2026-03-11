<template>
  <article class="project-card">

    <h3 class="card-title">{{ project.title }}</h3>
    <p class="card-description">{{ project.description }}</p>

    <div class="card-footer">
      <div class="tech-list">
        <span v-for="t in project.tech" :key="t" class="tech-pill">{{ t }}</span>
      </div>
      <a
        v-if="project.link"
        :href="project.link"
        target="_blank"
        rel="noopener noreferrer"
        class="card-link"
      >
        View Project ↗
      </a>
    </div>
  </article>
</template>

<script setup>
const props = defineProps({
  project: { type: Object, required: true },
})
</script>

<style scoped>
.project-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  height: 100%;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  backdrop-filter: blur(6px);
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: rgba(99, 102, 241, 0.5);
  box-shadow: 0 8px 32px rgba(99, 102, 241, 0.15);
}


/* ── body ── */
.card-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #f1f5f9;
  margin: 0;
  line-height: 1.3;
}

.card-description {
  font-size: 0.82rem;
  color: #94a3b8;
  line-height: 1.6;
  margin: 0;
  flex: 1;
}

/* ── footer ── */
.card-footer {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-top: auto;
}

.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.tech-pill {
  background: rgba(99, 102, 241, 0.15);
  border: 1px solid rgba(99, 102, 241, 0.3);
  color: #a5b4fc;
  font-size: 0.68rem;
  font-weight: 600;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  letter-spacing: 0.02em;
}

.card-link {
  font-size: 0.78rem;
  font-weight: 600;
  color: #818cf8;
  text-decoration: none;
  transition: color 0.2s;
}

.card-link:hover {
  color: #c7d2fe;
}
</style>

