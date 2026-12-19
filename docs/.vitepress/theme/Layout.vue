<script setup lang="ts">
import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { usePearlTemplate } from './composables/usePearlTemplate';
import PearlArticleHero from './components/PearlArticleHero.vue';
import PearlAnswerFirst from './components/PearlAnswerFirst.vue';
import PearlBrandShowcase from './components/PearlBrandShowcase.vue';
import PearlArticleTOC from './components/PearlArticleTOC.vue';
import PearlArticleFooter from './components/PearlArticleFooter.vue';

const { Layout } = DefaultTheme;
const { frontmatter, page } = useData();
const { isHome, template, brandSlug, isTroubleshooting } = usePearlTemplate();

const mins = ref(5);
const progress = ref(0);
const showTop = ref(false);

function syncBodyClass() {
  if (typeof document === 'undefined') return;
  if (isHome.value) {
    document.body.classList.remove('pe-editorial-active');
    document.body.removeAttribute('data-pe-template');
  } else {
    document.body.classList.add('pe-editorial-active');
    document.body.setAttribute('data-pe-template', template.value);
  }
}

function updateReading() {
  syncBodyClass();
  nextTick(() => {
    const txt = document.querySelector('.vp-doc')?.textContent || '';
    const cn = (txt.match(/[\u4e00-\u9fa5]/g) || []).length;
    mins.value = Math.max(1, Math.ceil(cn / 400));
  });
}

function onScroll() {
  const doc = document.documentElement;
  const h = doc.scrollHeight - doc.clientHeight;
  progress.value = h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0;
  showTop.value = window.scrollY > 420;
}

onMounted(() => {
  updateReading();
  window.addEventListener('scroll', onScroll, { passive: true });
});

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', onScroll);
  }
});

watch(() => page.value.relativePath, updateReading);
</script>

<template>
  <div class="pe-progress-bar" aria-hidden="true">
    <div class="pe-progress-fill" :style="{ width: `${progress}%` }"></div>
  </div>

  <Layout>
    <template #doc-before>
      <template v-if="!isHome">
        <PearlArticleHero :mins="mins" />
        <PearlAnswerFirst v-if="!brandSlug" />
        <PearlBrandShowcase
          v-if="template === 'ranking' && frontmatter.showPromo !== false"
          variant="spotlight"
        />
      </template>
    </template>

    <template #doc-after>
      <template v-if="!isHome">
        <PearlBrandShowcase
          v-if="isTroubleshooting && frontmatter.showPromo !== false"
          variant="post-solution"
        />
        <PearlArticleFooter />
      </template>
    </template>
  </Layout>

  <PearlArticleTOC v-if="!isHome" mode="floating" />

  <button
    v-show="showTop"
    type="button"
    class="pe-back-top"
    aria-label="返回顶部"
    @click="window.scrollTo({ top: 0, behavior: 'smooth' })"
  >
    ↑
  </button>
</template>

<style scoped>
.pe-progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 60;
  pointer-events: none;
}

.pe-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #6f9f8b, #a8d8c8, #c8b9e8);
  transition: width 0.1s linear;
}

.pe-back-top {
  position: fixed;
  right: 24px;
  bottom: 20px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--border-champagne);
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: var(--sh-float);
  font-size: 18px;
  font-weight: 700;
  color: var(--ap-accent-deep);
  cursor: pointer;
  z-index: 50;
  transition: transform 0.2s ease;
}

.pe-back-top:hover {
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .pe-back-top {
    right: 16px;
    bottom: 20px;
  }
}
</style>
