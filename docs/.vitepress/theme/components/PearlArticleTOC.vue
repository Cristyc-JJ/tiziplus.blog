<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { onContentUpdated, useData } from 'vitepress';

interface TocHeader {
  level: number;
  title: string;
  slug: string;
  idx: number;
}

const props = withDefaults(defineProps<{
  mode?: 'top' | 'floating';
}>(), {
  mode: 'top'
});

const { page } = useData();
const isOpen = ref(false);
const activeSlug = ref('');
const mobileExpanded = ref(false);
const scannedHeaders = ref<TocHeader[]>([]);

function scanDomHeaders() {
  if (typeof document === 'undefined') return;
  nextTick(() => {
    const nodes = Array.from(document.querySelectorAll('.vp-doc h2[id], .vp-doc h3[id]'));
    const list: TocHeader[] = [];
    let h2Count = 0;
    for (const el of nodes) {
      if (el.closest('.pe-article-footer') || el.closest('.pe-faq')) continue;
      const level = el.tagName === 'H2' ? 2 : 3;
      if (level === 2) h2Count += 1;
      const rawText = (el.textContent || '').replace(/#$/, '').trim();
      if (!rawText || !el.id) continue;
      list.push({
        level,
        title: rawText,
        slug: el.id,
        idx: h2Count
      });
    }
    scannedHeaders.value = list;
  });
}

const flatHeaders = computed(() => {
  if (scannedHeaders.value.length) return scannedHeaders.value;
  const raw = (page.value.headers || []) as { level: number; title: string; slug: string; children?: any[] }[];
  const list: TocHeader[] = [];
  let h2Count = 0;
  function walk(items: any[]) {
    for (const item of items) {
      if (item.level === 2) {
        h2Count += 1;
        list.push({ level: 2, title: item.title, slug: item.slug, idx: h2Count });
      } else if (item.level === 3) {
        list.push({ level: 3, title: item.title, slug: item.slug, idx: h2Count });
      }
      if (item.children?.length) walk(item.children);
    }
  }
  walk(raw);
  return list;
});

const h2Headers = computed(() => flatHeaders.value.filter((h) => h.level === 2));

function scrollToSlug(slug: string) {
  if (typeof document === 'undefined') return;
  const el = document.getElementById(slug);
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - 82;
    window.scrollTo({ top, behavior: 'smooth' });
    activeSlug.value = slug;
    isOpen.value = false;
  }
}

let observer: IntersectionObserver | null = null;

function bindObserver() {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
  observer?.disconnect();
  const els = flatHeaders.value
    .map((h) => document.getElementById(h.slug))
    .filter((el): el is HTMLElement => Boolean(el));
  if (!els.length) return;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSlug.value = entry.target.id;
        }
      }
    },
    { rootMargin: '-18% 0px -68% 0px', threshold: 0.05 }
  );
  els.forEach((el) => observer?.observe(el));
}

onMounted(() => {
  scanDomHeaders();
  if (props.mode === 'floating') {
    setTimeout(bindObserver, 180);
  }
});

onContentUpdated(() => {
  scanDomHeaders();
  if (props.mode === 'floating') {
    setTimeout(bindObserver, 180);
  }
});

watch(
  () => page.value.relativePath,
  () => {
    isOpen.value = false;
    activeSlug.value = '';
    scanDomHeaders();
    if (props.mode === 'floating') {
      setTimeout(bindObserver, 200);
    }
  }
);

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>

<template>
  <!-- 模式一：Hero 下方的杂志章节索引 -->
  <nav v-if="mode === 'top' && h2Headers.length" class="pe-toc-top" aria-label="文章章节索引">
    <div class="pe-toc-top-head">
      <div class="pe-toc-top-title">
        <span class="pe-toc-dot"></span>
        <span>章节内容索引 · 共 {{ h2Headers.length }} 章</span>
      </div>
      <button
        type="button"
        class="pe-toc-mobile-toggle"
        :aria-expanded="mobileExpanded"
        @click="mobileExpanded = !mobileExpanded"
      >
        {{ mobileExpanded ? '收起章节' : '展开全部章节' }}
      </button>
    </div>

    <div :class="['pe-toc-grid', { 'is-expanded': mobileExpanded }]">
      <a
        v-for="item in h2Headers"
        :key="item.slug"
        :href="`#${item.slug}`"
        class="pe-toc-chip"
        @click.prevent="scrollToSlug(item.slug)"
      >
        <span class="pe-toc-num">{{ String(item.idx).padStart(2, '0') }}</span>
        <span class="pe-toc-label">{{ item.title }}</span>
      </a>
    </div>
  </nav>

  <!-- 模式二：阅读过程中的独立悬浮目录控件（桌面端右侧悬浮 + 移动端底部不遮挡胶囊） -->
  <div v-else-if="mode === 'floating' && flatHeaders.length" class="pe-toc-float-wrap">
    <button
      type="button"
      class="pe-toc-trigger"
      :aria-expanded="isOpen"
      aria-label="打开文章目录"
      @click="isOpen = !isOpen"
    >
      <span class="pe-toc-trigger-icon">☰</span>
      <span class="pe-toc-trigger-text">目录 ({{ h2Headers.length }})</span>
    </button>

    <Transition name="pe-drawer">
      <aside v-if="isOpen" class="pe-toc-drawer" aria-label="浮动文章目录">
        <div class="pe-toc-drawer-head">
          <div>
            <div class="pe-toc-drawer-eyebrow">PEARL EDITORIAL INDEX</div>
            <div class="pe-toc-drawer-title">本页章节导航</div>
          </div>
          <button type="button" class="pe-toc-close" aria-label="关闭目录" @click="isOpen = false">✕</button>
        </div>

        <div class="pe-toc-drawer-scroll">
          <a
            v-for="item in flatHeaders"
            :key="item.slug"
            :href="`#${item.slug}`"
            :class="[
              'pe-toc-link',
              item.level === 3 ? 'is-sub' : 'is-main',
              { 'is-active': activeSlug === item.slug }
            ]"
            @click.prevent="scrollToSlug(item.slug)"
          >
            <span v-if="item.level === 2" class="pe-toc-link-num">{{ String(item.idx).padStart(2, '0') }}</span>
            <span class="pe-toc-link-text">{{ item.title }}</span>
          </a>
        </div>
      </aside>
    </Transition>
  </div>
</template>

<style scoped>
.pe-toc-top {
  margin-top: 22px;
  padding: 18px 22px;
  border-radius: var(--r-card);
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid var(--border-champagne);
  box-shadow: var(--sh-content);
}

.pe-toc-top-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.pe-toc-top-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 700;
  color: var(--ap-text);
  letter-spacing: 0.02em;
}

.pe-toc-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--ap-accent), var(--ap-lavender));
}

.pe-toc-mobile-toggle {
  display: none;
  border: 1px solid var(--border-champagne);
  background: #ffffff;
  color: var(--ap-text);
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  cursor: pointer;
}

.pe-toc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  align-items: stretch;
}

.pe-toc-chip {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 9px 12px;
  border-radius: 14px;
  background: rgba(248, 245, 240, 0.75);
  border: 1px solid rgba(217, 203, 185, 0.48);
  text-decoration: none !important;
  color: var(--ap-text) !important;
  font-size: 13.5px;
  line-height: 1.45;
  transition: all 0.2s ease;
}

.pe-toc-chip:hover {
  background: #ffffff;
  border-color: var(--ap-accent);
  transform: translateY(-1px);
}

.pe-toc-num {
  font-size: 11.5px;
  font-weight: 700;
  color: var(--ap-accent-deep);
  flex-shrink: 0;
}

.pe-toc-label {
  overflow-wrap: break-word;
}

/* 悬浮目录控件 */
.pe-toc-float-wrap {
  position: fixed;
  right: 24px;
  bottom: 80px;
  z-index: 48;
}

.pe-toc-trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 16px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--border-champagne);
  box-shadow: var(--sh-float);
  color: var(--ap-text);
  font-size: 13px;
  font-weight: 650;
  cursor: pointer;
  transition: all 0.22s ease;
}

.pe-toc-trigger:hover {
  border-color: var(--ap-accent);
  transform: translateY(-2px);
}

.pe-toc-trigger-icon {
  color: var(--ap-accent-deep);
  font-size: 14px;
}

.pe-toc-drawer {
  position: absolute;
  right: 0;
  bottom: 56px;
  width: 310px;
  max-width: calc(100vw - 32px);
  max-height: min(62vh, 460px);
  display: flex;
  flex-direction: column;
  padding: 16px;
  border-radius: var(--r-card);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border: 1px solid var(--border-champagne);
  box-shadow: 0 24px 60px rgba(36, 58, 56, 0.16);
}

.pe-toc-drawer-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding-bottom: 12px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--border-champagne);
}

.pe-toc-drawer-eyebrow {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--ap-accent-deep);
}

.pe-toc-drawer-title {
  font-size: 15px;
  font-weight: 750;
  color: var(--ap-text);
}

.pe-toc-close {
  border: none;
  background: var(--ap-bg-alt);
  color: var(--ap-text-2);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 12px;
}

.pe-toc-drawer-scroll {
  overflow-y: auto;
  padding-right: 4px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pe-toc-link {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 10px;
  text-decoration: none !important;
  color: var(--ap-text-2) !important;
  font-size: 13px;
  line-height: 1.45;
  transition: background 0.18s ease, color 0.18s ease;
}

.pe-toc-link.is-sub {
  padding-left: 28px;
  font-size: 12.5px;
}

.pe-toc-link:hover,
.pe-toc-link.is-active {
  background: rgba(168, 216, 200, 0.25);
  color: var(--ap-text) !important;
  font-weight: 600;
}

.pe-toc-link-num {
  font-size: 11px;
  font-weight: 700;
  color: var(--ap-accent-deep);
}

.pe-drawer-enter-active,
.pe-drawer-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.pe-drawer-enter-from,
.pe-drawer-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.98);
}

@media (max-width: 960px) {
  .pe-toc-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .pe-toc-top {
    padding: 14px 16px;
  }
  .pe-toc-mobile-toggle {
    display: inline-flex;
  }
  .pe-toc-grid {
    display: none;
    grid-template-columns: 1fr;
  }
  .pe-toc-grid.is-expanded {
    display: grid;
  }
  .pe-toc-float-wrap {
    right: auto;
    left: 16px;
    bottom: 20px;
  }
  .pe-toc-drawer {
    right: auto;
    left: 0;
    bottom: 54px;
    width: calc(100vw - 32px);
  }
}
</style>
