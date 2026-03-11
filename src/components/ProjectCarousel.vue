<template>
  <section class="carousel-section">
    <div class="carousel-wrapper">
      <button class="nav-btn nav-prev" @click="prev" aria-label="Previous">&#8592;</button>

      <Carousel
        ref="carouselRef"
        v-bind="settings"
        :autoplay="4000"
        :wrap-around="true"
        :pause-autoplay-on-hover="true"
        class="tc-carousel"
        @slide-end="onSlideEnd"
      >
        <Slide v-for="project in projects" :key="project.id" class="carousel-slide">
          <ProjectCard :project="project" />
        </Slide>
      </Carousel>

      <button class="nav-btn nav-next" @click="next" aria-label="Next">&#8594;</button>
    </div>

    <!-- dot pagination -->
    <div class="dots">
      <span
      v-for="n in projects.length"
      :key="n"
      class="dot"
      :class="{ active: n - 1 === currentSlide }"
      @click="goTo(n - 1)"
    />
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'
import ProjectCard from './ProjectCard.vue'
import { projects } from '@/data/projects.js'

const carouselRef = ref(null)
const currentSlide = ref(0)

const settings = computed(() => ({
  itemsToShow: 1,
  snapAlign: 'start',
  breakpoints: {
    640:  { itemsToShow: 1.2 },
    768:  { itemsToShow: 2,   gap: 16 },
    1024: { itemsToShow: 3,   gap: 20 },
    1280: { itemsToShow: 3.2, gap: 20 },
  },
}))

function onSlideEnd({ currentSlideIndex }) {
  currentSlide.value = currentSlideIndex
}

function prev() { carouselRef.value?.prev() }
function next() { carouselRef.value?.next() }
function goTo(i) { carouselRef.value?.slideTo(i) }
</script>

<style scoped>
.carousel-section {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}

.carousel-wrapper {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* ── override vue3-carousel slide padding ── */
:deep(.tc-carousel) {
  flex: 1;
  min-width: 0;
}

:deep(.carousel__slide) {
  padding: 0.5rem 0.6rem;
  align-items: stretch;
}

:deep(.carousel__track) {
  align-items: stretch;
}

/* ── nav buttons ── */
.nav-btn {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(99, 102, 241, 0.15);
  border: 1px solid rgba(99, 102, 241, 0.35);
  color: #a5b4fc;
  font-size: 1.1rem;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background 0.2s, color 0.2s;
  z-index: 2;
}

.nav-btn:hover {
  background: rgba(99, 102, 241, 0.35);
  color: #e0e7ff;
}

/* ── dots ── */
.dots {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  justify-content: center;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;
}

.dot.active {
  background: #6366f1;
  transform: scale(1.3);
}
</style>

