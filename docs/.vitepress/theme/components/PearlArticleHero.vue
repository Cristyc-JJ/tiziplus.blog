<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import { usePearlTemplate } from '../composables/usePearlTemplate';
import { getBrandBySlug, formatPrice, randomizeAffiliateHref } from '../data/brands';
import PearlArticleMeta from './PearlArticleMeta.vue';
import PearlArticleTOC from './PearlArticleTOC.vue';

withDefaults(defineProps<{
  mins?: number;
}>(), {
  mins: 5
});

const { frontmatter, page } = useData();
const { visualKind, template, brandSlug, relPath } = usePearlTemplate();

const resolvedTitle = computed(() => frontmatter.value.title || page.value.title || '梯子优选专题');
const resolvedDesc = computed(() => frontmatter.value.description || '');
const brand = computed(() => (brandSlug.value ? getBrandBySlug(brandSlug.value) : undefined));

const yearBadge = computed(() => {
  if (relPath.value.includes('2027')) return '2027';
  return '2026';
});

const topicTags = computed(() => {
  if (Array.isArray(frontmatter.value.tags) && frontmatter.value.tags.length) {
    return frontmatter.value.tags.slice(0, 4);
  }
  if (template.value === 'ranking') return ['公开接口核验', 'x1 倍率筛选', '多周期成本对比'];
  if (template.value === 'brand') return ['品牌独立档案', '套餐单价拆解', '客观局限说明'];
  if (visualKind.value === 'client') return ['多端配置', '规则分流', '实操步骤'];
  if (visualKind.value === 'diagnostic') return ['排错清单', '原因定位', '修复验证'];
  return ['底层原理', '架构对比', '百科参考'];
});
</script>

<template>
  <section class="pe-hero-breakout" aria-label="文章头部导览">
    <div class="pe-hero pe-glass-stage">
      <div class="pe-hero-aurora" aria-hidden="true"></div>

      <div class="pe-hero-grid">
        <!-- 左侧：编辑式排版标题区 -->
        <div class="pe-hero-left">
          <PearlArticleMeta :mins="mins" />

          <div class="pe-hero-tags">
            <span v-for="tag in topicTags" :key="tag" class="pe-topic-tag"># {{ tag }}</span>
          </div>

          <h1 class="pe-hero-title">{{ resolvedTitle }}</h1>

          <p v-if="resolvedDesc" class="pe-hero-desc">{{ resolvedDesc }}</p>
        </div>

        <!-- 右侧：按文章类型动态切换的玻璃视觉装置 -->
        <div class="pe-hero-right">
          <!-- 1. 年度推荐 / 榜单视觉装置 -->
          <div v-if="visualKind === 'annual'" class="pe-apparatus pe-apparatus-annual">
            <div class="pe-app-badge">ANNUAL EDITION · {{ yearBadge }}</div>
            <div class="pe-app-year">{{ yearBadge }}</div>
            <div class="pe-app-sub">梯子优选公开资料核验矩阵</div>
            <div class="pe-app-metrics">
              <div class="pe-app-metric">
                <strong>12 家</strong>
                <span>收录品牌</span>
              </div>
              <div class="pe-app-metric">
                <strong>6 档+</strong>
                <span>透明套餐</span>
              </div>
              <div class="pe-app-metric">
                <strong>x1</strong>
                <span>主流倍率</span>
              </div>
            </div>
          </div>

          <!-- 2. 品牌评测档案视觉装置 -->
          <div v-else-if="visualKind === 'brand'" class="pe-apparatus pe-apparatus-brand">
            <template v-if="brand">
              <div class="pe-brand-top">
                <div class="pe-brand-logo">
                  <img :src="brand.logo" :alt="`${brand.name} 官方 Logo`" width="52" height="52" />
                </div>
                <div>
                  <div class="pe-app-badge">档案 #{{ String(brand.rank).padStart(2, '0') }}</div>
                  <div class="pe-brand-title">{{ brand.name }}</div>
                </div>
              </div>
              <div class="pe-brand-kv">
                <div><span>月付起</span><strong>{{ formatPrice(brand.startingMonthlyPrice) }}</strong></div>
                <div><span>年付起</span><strong>{{ formatPrice(brand.startingYearlyPrice) }}</strong></div>
                <div><span>线路</span><strong>{{ brand.routeType }}</strong></div>
                <div><span>倍率</span><strong>{{ brand.multiplier }}</strong></div>
              </div>
              <a
                :href="brand.affiliateUrl"
                target="_blank"
                rel="noopener noreferrer sponsored"
                class="lg-btn-primary pe-brand-cta"
                @click="randomizeAffiliateHref($event, brand)"
                @auxclick="randomizeAffiliateHref($event, brand)"
              >
                前往官方入口
              </a>
            </template>
            <template v-else>
              <div class="pe-app-badge">BRAND ARCHIVE · 12 BRANDS</div>
              <div class="pe-app-sub" style="margin-top:10px;font-size:15px;font-weight:700;color:var(--ap-text);">
                机场品牌库与评测对比专栏
              </div>
              <p class="pe-app-note">基于官方访客接口与公开套餐资料建立横向档案，不虚构测速与跑分。</p>
            </template>
          </div>

          <!-- 3. 客户端设备与步骤视觉装置 -->
          <div v-else-if="visualKind === 'client'" class="pe-apparatus pe-apparatus-client">
            <div class="pe-app-badge">CLIENT WORKFLOW</div>
            <div class="pe-client-os">
              <span>Windows</span>
              <span>macOS</span>
              <span>iOS</span>
              <span>Android</span>
            </div>
            <div class="pe-client-steps">
              <div class="pe-cstep"><b>01</b><span>导入订阅链接</span></div>
              <div class="pe-cstep"><b>02</b><span>启用规则分流</span></div>
              <div class="pe-cstep"><b>03</b><span>开启系统代理 / TUN</span></div>
            </div>
          </div>

          <!-- 4. 故障排查诊断流程视觉装置 -->
          <div v-else-if="visualKind === 'diagnostic'" class="pe-apparatus pe-apparatus-diag">
            <div class="pe-app-badge">DIAGNOSTIC TRIAGE</div>
            <div class="pe-diag-flow">
              <div class="pe-diag-node">
                <span class="pe-diag-step">STEP 1</span>
                <strong>核对订阅与系统时间</strong>
              </div>
              <div class="pe-diag-arrow">↓</div>
              <div class="pe-diag-node">
                <span class="pe-diag-step">STEP 2</span>
                <strong>检查 DNS 与 TUN 接管</strong>
              </div>
              <div class="pe-diag-arrow">↓</div>
              <div class="pe-diag-node">
                <span class="pe-diag-step">STEP 3</span>
                <strong>切换入口与备用线路</strong>
              </div>
            </div>
          </div>

          <!-- 5. 网络科普与协议示意图视觉装置 -->
          <div v-else class="pe-apparatus pe-apparatus-network">
            <div class="pe-app-badge">TOPOLOGY SCHEMATIC</div>
            <svg viewBox="0 0 280 120" class="pe-net-svg" role="img" aria-label="跨境代理链路拓扑示意图">
              <defs>
                <linearGradient id="peLineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#6f9f8b" />
                  <stop offset="50%" stop-color="#a8d8c8" />
                  <stop offset="100%" stop-color="#c8b9e8" />
                </linearGradient>
              </defs>
              <path d="M 38 60 Q 92 24 140 60 T 242 60" fill="none" stroke="url(#peLineGrad)" stroke-width="3" stroke-dasharray="5 4" />
              <circle cx="38" cy="60" r="18" fill="#ffffff" stroke="#d9cbb9" stroke-width="1.5" />
              <circle cx="140" cy="60" r="22" fill="#ffffff" stroke="#6f9f8b" stroke-width="2" />
              <circle cx="242" cy="60" r="18" fill="#ffffff" stroke="#c8b9e8" stroke-width="1.5" />
              <text x="38" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#243a38">终端</text>
              <text x="140" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#558471">BGP/专线</text>
              <text x="242" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#243a38">目标节点</text>
            </svg>
            <div class="pe-app-note">局部链路分段 · 加密封装 · 规则分流</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Hero 下方独立内容导航 -->
    <PearlArticleTOC mode="top" />
  </section>
</template>

<style scoped>
.pe-hero {
  padding: 32px 34px;
}

.pe-hero-aurora {
  position: absolute;
  inset: -40% -10% auto auto;
  width: 420px;
  height: 420px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(168, 216, 200, 0.28) 0%, rgba(200, 185, 232, 0.16) 45%, transparent 72%);
  pointer-events: none;
}

.pe-hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(260px, 0.85fr);
  gap: 28px;
  align-items: center;
}

.pe-hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.pe-topic-tag {
  font-size: 12px;
  font-weight: 600;
  color: var(--ap-accent-deep);
  background: rgba(168, 216, 200, 0.22);
  padding: 3px 10px;
  border-radius: 999px;
  border: 1px solid rgba(111, 159, 139, 0.22);
}

.pe-hero-title {
  margin: 0 0 14px !important;
  font-size: clamp(24px, 3vw, 34px) !important;
  font-weight: 800 !important;
  line-height: 1.34 !important;
  letter-spacing: -0.02em;
  color: var(--ap-text) !important;
  overflow-wrap: break-word;
  word-break: normal;
}

.pe-hero-desc {
  margin: 0 !important;
  font-size: 15.5px !important;
  line-height: 1.78 !important;
  color: var(--ap-text-2) !important;
}

.pe-apparatus {
  padding: 20px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid var(--border-champagne);
  box-shadow: 0 14px 34px rgba(36, 58, 56, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.95);
}

.pe-app-badge {
  display: inline-block;
  font-size: 10.5px;
  font-weight: 750;
  letter-spacing: 0.08em;
  color: var(--ap-accent-deep);
  background: rgba(168, 216, 200, 0.28);
  padding: 3px 9px;
  border-radius: 999px;
}

.pe-app-year {
  font-size: 46px;
  font-weight: 850;
  line-height: 1.05;
  margin: 10px 0 4px;
  background: linear-gradient(135deg, var(--ap-text), var(--ap-accent));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.pe-app-sub {
  font-size: 13px;
  color: var(--ap-text-2);
  margin-bottom: 14px;
}

.pe-app-metrics {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.pe-app-metric {
  padding: 9px 8px;
  border-radius: 12px;
  background: var(--ap-bg);
  border: 1px solid var(--border-champagne);
  text-align: center;
}

.pe-app-metric strong {
  display: block;
  font-size: 15px;
  color: var(--ap-text);
}

.pe-app-metric span {
  font-size: 11px;
  color: var(--ap-text-2);
}

.pe-brand-top {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.pe-brand-logo {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid var(--border-champagne);
  padding: 4px;
  flex-shrink: 0;
}

.pe-brand-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 10px !important;
}

.pe-brand-title {
  font-size: 18px;
  font-weight: 750;
  color: var(--ap-text);
  margin-top: 4px;
}

.pe-brand-kv {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 14px;
}

.pe-brand-kv > div {
  padding: 8px 10px;
  border-radius: 12px;
  background: var(--ap-bg);
  border: 1px solid var(--border-champagne);
}

.pe-brand-kv span {
  display: block;
  font-size: 11px;
  color: var(--ap-text-2);
}

.pe-brand-kv strong {
  font-size: 13px;
  color: var(--ap-text);
}

.pe-brand-cta {
  width: 100%;
}

.pe-client-os {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 12px 0;
}

.pe-client-os span {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--ap-bg);
  border: 1px solid var(--border-champagne);
}

.pe-client-steps {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pe-cstep {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 12px;
  background: var(--ap-bg);
  font-size: 13px;
}

.pe-cstep b {
  color: var(--ap-accent-deep);
  font-size: 12px;
}

.pe-diag-flow {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 12px;
}

.pe-diag-node {
  padding: 8px 12px;
  border-radius: 12px;
  background: var(--ap-bg);
  border: 1px solid var(--border-champagne);
}

.pe-diag-step {
  display: block;
  font-size: 10px;
  font-weight: 700;
  color: var(--ap-accent-deep);
}

.pe-diag-node strong {
  font-size: 12.5px;
  color: var(--ap-text);
}

.pe-diag-arrow {
  text-align: center;
  font-size: 12px;
  color: var(--ap-text-2);
}

.pe-net-svg {
  width: 100%;
  height: auto;
  margin: 8px 0 4px;
}

.pe-app-note {
  margin: 8px 0 0 !important;
  font-size: 12.5px !important;
  color: var(--ap-text-2) !important;
}

@media (max-width: 900px) {
  .pe-hero {
    padding: 22px 20px;
  }
  .pe-hero-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}

@media (max-width: 430px) {
  .pe-hero {
    padding: 18px 14px;
  }
  .pe-hero-title {
    font-size: 22px !important;
  }
}
</style>
