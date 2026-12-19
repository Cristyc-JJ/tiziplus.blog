<script setup lang="ts">
import { computed, ref } from 'vue';
import { brandsData, getFeaturedBrand, formatPrice } from '../data/brands';
import EdgeNodePromotion from './EdgeNodePromotion.vue';
import BrandCard from './BrandCard.vue';
import CompareMatrix from './CompareMatrix.vue';
import CostCalculator from './CostCalculator.vue';

const featured = getFeaturedBrand();
const activeBrandIdx = ref<number>(0);
const activeBrand = computed(() => brandsData[activeBrandIdx.value] || brandsData[0]);

const glowX = ref(50);
const glowY = ref(50);
const tiltX = ref(0);
const tiltY = ref(0);

function onHeroMove(e: MouseEvent) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const px = ((e.clientX - rect.left) / rect.width) * 100;
  const py = ((e.clientY - rect.top) / rect.height) * 100;
  glowX.value = +px.toFixed(1);
  glowY.value = +py.toFixed(1);
  tiltX.value = +(((px / 100) - 0.5) * 10).toFixed(2);
  tiltY.value = +(((py / 100) - 0.5) * -8).toFixed(2);
}

function onHeroLeave() {
  tiltX.value = 0;
  tiltY.value = 0;
}

const pillarStrip = [
  { code: 'PILLAR 01', label: '梯子选择研究', sub: '需求评估、选型标准与避坑决策框架', href: '/recommend/', tag: '选择研究' },
  { code: 'PILLAR 02', label: '服务与品牌识别', sub: '12 家品牌公开资料核验与档案库', href: '/brands/', tag: '品牌识别' },
  { code: 'PILLAR 03', label: '套餐经济学', sub: '月/年/不限时单价与倍率成本核算', href: '/compare/', tag: '成本对比' },
  { code: 'PILLAR 04', label: '网络技术百科', sub: 'IPLC、IEPL、BGP、DNS 与协议机制', href: '/knowledge/', tag: '技术百科' },
  { code: 'PILLAR 05', label: '网络使用实验室', sub: '客户端配置、AI 接入与故障排查', href: '/clients/', tag: '使用实验' },
  { code: 'PILLAR 06', label: '年度行业观察', sub: '2026–2027 线路演进与透明度报告', href: '/annual/', tag: '年度观察' }
];

const knowledgeCols = [
  { code: '01', title: '跨境线路架构', desc: '直连、中转、BGP、IEPL 与 IPLC 路径与成本差异', href: '/knowledge/line/' },
  { code: '02', title: '代理与 VPN 原理', desc: '应用层分流规则与传统系统级全隧道 VPN 区分', href: '/knowledge/proxy/' },
  { code: '03', title: 'DNS 解析与防泄漏', desc: 'DoH / DoT 与 Fake-IP 机制如何消除本地 DNS 污染', href: '/knowledge/dns/' },
  { code: '04', title: '住宅 IP 与机房 IP', desc: 'ASN 归属对 AI 平台与流媒体风控的影响', href: '/knowledge/ip/' },
  { code: '05', title: '传输协议演进', desc: 'TCP、UDP、TLS、QUIC 与 Hysteria 2 抗丢包比较', href: '/knowledge/protocol/' },
  { code: '06', title: '性能与 MTU 解析', desc: '延迟、抖动、丢包率及分片异常的底层原因', href: '/knowledge/network-performance/' }
];

const clientSteps = [
  { step: '步骤 01', title: '选择活跃开源或正规客户端', detail: '桌面端用 Clash Verge Rev / v2rayN，iOS 用 Shadowrocket / Stash，路由器用 OpenClash。', href: '/clients/' },
  { step: '步骤 02', title: '核对来源并导入订阅链接', detail: '从官方仓库或正版商店获取软件，将机场订阅 URL 粘贴至配置栏并激活。', href: '/clients/clash-verge/' },
  { step: '步骤 03', title: '启用 Rule 规则分流或 TUN 模式', detail: '日常网页保持 Rule 规则分流；终端开发或游戏联机时开启 TUN 虚拟网卡。', href: '/clients/sing-box/' }
];

const clientMatrix = [
  { name: 'Clash Verge Rev', os: 'Win / Mac / Linux', href: '/clients/clash-verge/' },
  { name: 'Shadowrocket', os: 'iOS / iPadOS', href: '/clients/shadowrocket/' },
  { name: 'Stash', os: 'iOS / macOS', href: '/clients/stash/' },
  { name: 'v2rayN', os: 'Windows / Linux', href: '/clients/v2rayn/' },
  { name: 'sing-box', os: '全平台通用核心', href: '/clients/sing-box/' },
  { name: 'Surge', os: 'macOS / iOS', href: '/clients/surge/' },
  { name: 'Quantumult X', os: 'iOS / iPadOS', href: '/clients/quantumult-x/' },
  { name: 'OpenClash', os: 'OpenWrt 路由器', href: '/clients/openclash/' }
];

const aiEditorial = [
  { title: 'ChatGPT 连接失败与地区限制排查', tag: 'OpenAI', href: '/ai/chatgpt/' },
  { title: 'Gemini 访问受限与账号归属检查', tag: 'Google', href: '/ai/gemini/' },
  { title: 'Claude 高敏感度风控与固定出口建议', tag: 'Anthropic', href: '/ai/claude/' },
  { title: 'Codex 终端代理配置（TUN vs 环境变量）', tag: 'CLI 开发', href: '/ai/codex/' }
];

const diagnosticMatrix = [
  { code: 'ERR-01', title: '所有节点超时', hint: '校准系统时钟 · 刷新订阅 · 检查套餐余额', href: '/troubleshooting/timeout/' },
  { code: 'ERR-02', title: 'DNS 解析异常', hint: '开启远程 DNS / Fake-IP · 排查 IPv6 泄漏', href: '/troubleshooting/dns/' },
  { code: 'ERR-03', title: '订阅更新失败', hint: '关闭代理直连更新 · 核对最新线路检测页', href: '/troubleshooting/subscription/' },
  { code: 'ERR-04', title: '晚高峰连接缓慢', hint: '区分本地宽带与公网拥堵 · 切换专线节点', href: '/troubleshooting/slow/' },
  { code: 'ERR-05', title: 'TUN 模式冲突', hint: '安装服务模式 · 关闭冲突 VPN · 调低 MTU', href: '/troubleshooting/tun/' }
];

const magazineArticles = [
  { date: '2026-12-19', cat: '年度支柱', title: '2026 梯子推荐排行榜：好用、稳定、高速与高性价比机场服务全面对比', href: '/recommend/2026/' },
  { date: '2026-12-19', cat: '年度观察', title: '2027 梯子推荐排行榜：年度品牌观察、机场套餐比较与高速稳定服务选购指南', href: '/recommend/2027/' },
  { date: '2026-12-19', cat: '深度评测', title: '边缘节点（EdgeNova）深度评测：10 档公开套餐与全线 IPLC 解析', href: '/reviews/edge-node/' },
  { date: '2026-12-19', cat: '术语词典', title: '梯子术语词典：IPLC、IEPL、BGP、Mihomo 与 Fake-IP 速查', href: '/dictionary/' },
  { date: '2026-12-19', cat: '更新日志', title: '12 家品牌资料更新日志与核验时间线', href: '/updates/' }
];
</script>

<template>
  <div class="lg-container lg-page-enter">
    <!-- 第一屏：Aurora Pearl 不对称 4D 珍珠玻璃首屏 -->
    <section
      class="ap-hero"
      @mousemove="onHeroMove"
      @mouseleave="onHeroLeave"
      :style="{ '--mx': `${glowX}%`, '--my': `${glowY}%` }"
    >
      <div class="ap-hero-copy">
        <div class="ap-hero-tags">
          <span class="lg-pill lg-pill-blue">梯子优选 · tiziplus.blog</span>
          <span class="lg-pill lg-pill-silver">梯子选择研究与网络知识平台</span>
          <span class="lg-pill lg-pill-cyan">Aurora Pearl 编辑版</span>
        </div>
        <h1 class="ap-hero-h1">梯子优选：<br />梯子选择研究与网络知识平台</h1>
        <p class="ap-hero-sub">
          围绕梯子选择研究、品牌识别、套餐经济学、网络技术百科、使用实验室与年度行业观察六大支柱，让每一次选择都有清晰依据。
        </p>
        <div class="ap-hero-actions">
          <a href="/recommend/2026/" class="lg-btn-primary">梯子选择研究（2026）</a>
          <a href="/compare/" class="lg-btn-ghost">套餐经济学对比</a>
          <a href="/brands/" class="lg-btn-ghost">品牌识别档案库</a>
        </div>
      </div>

      <!-- 右侧：原创珍珠玻璃 4D 装置（无蓝色科技球体） -->
      <div
        class="ap-hero-apparatus"
        aria-hidden="true"
        :style="{ transform: `perspective(1100px) rotateY(${tiltX * 0.55}deg) rotateX(${tiltY * 0.55}deg)` }"
      >
        <div class="ap-pearl-sphere ap-sphere-lg"></div>
        <div class="ap-pearl-sphere ap-sphere-sm"></div>
        <div class="ap-champagne-ring ap-ring-a"></div>
        <div class="ap-champagne-ring ap-ring-b"></div>

        <div class="ap-glass-widget ap-gw-mint">
          <span class="lg-pill lg-pill-blue">唯一重点推荐</span>
          <strong>{{ featured.name }} · {{ featured.englishName }}</strong>
          <span>全线 IPLC · x1 倍率 · 月付 {{ formatPrice(featured.startingMonthlyPrice) }} 起</span>
        </div>

        <div class="ap-glass-widget ap-gw-lavender">
          <span class="lg-pill lg-pill-cyan">实证档案库</span>
          <strong>12 家品牌 · 72 页专栏</strong>
          <span>官方图标核验 · 缺失项标待核实</span>
        </div>

        <div class="ap-glass-widget ap-gw-rose">
          <span class="lg-pill lg-pill-rose">透明成本</span>
          <strong>单 GB 成本与倍率核算</strong>
          <span>不虚构跑分 · 拒绝暗扣陷阱</span>
        </div>
      </div>
    </section>

    <!-- 第二屏：六大独立研究支柱入口带 -->
    <section class="lg-section" aria-label="六大内容支柱">
      <div class="ap-pillar-grid">
        <a v-for="p in pillarStrip" :key="p.href" :href="p.href" class="lg-card ap-strip-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="lg-pill lg-pill-silver">{{ p.tag }}</span>
            <span style="font-size:11px;font-weight:700;color:var(--ap-accent-deep);">{{ p.code }}</span>
          </div>
          <h3>{{ p.label }}</h3>
          <p>{{ p.sub }}</p>
        </a>
      </div>
    </section>

    <!-- 第三屏：边缘节点横向玻璃品牌展示 -->
    <section class="lg-section">
      <div class="lg-sec-head">
        <div>
          <h2 class="lg-sec-title">边缘节点 · 本站唯一重点推荐</h2>
          <p class="lg-sec-sub">公开接口核验 10 档完整套餐，全节点 x1 倍率且不限制同时连接客户端数量（商业推广入口）。</p>
        </div>
        <a href="/reviews/edge-node/" class="lg-btn-ghost">阅读深度评测 →</a>
      </div>
      <EdgeNodePromotion variant="hero" />
    </section>

    <!-- 第四屏：品牌数据库（左侧纵向品牌索引 + 右侧错位品牌卡 + 横向数据带） -->
    <section class="lg-section">
      <div class="lg-sec-head">
        <div>
          <h2 class="lg-sec-title">12 家机场品牌数据库</h2>
          <p class="lg-sec-sub">左侧切换品牌实时预览档案要点，下方横向数据带支持滑动快速浏览全部 12 家品牌。</p>
        </div>
        <a href="/brands/" class="lg-btn-ghost">全部品牌库 →</a>
      </div>

      <div class="ap-brand-split">
        <div class="lg-panel ap-brand-index" role="tablist" aria-label="品牌纵向索引">
          <button
            v-for="(b, idx) in brandsData"
            :key="b.slug"
            type="button"
            class="ap-idx-btn"
            :class="{ active: activeBrandIdx === idx }"
            @click="activeBrandIdx = idx"
          >
            <span class="ap-idx-num">#{{ String(b.rank).padStart(2, '0') }}</span>
            <span class="ap-idx-name">{{ b.name }}</span>
            <span class="ap-idx-price">{{ formatPrice(b.startingMonthlyPrice) }}</span>
          </button>
        </div>

        <div class="ap-brand-stagger">
          <BrandCard :brand="activeBrand" />
          <div class="lg-card ap-stagger-detail">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <span class="lg-pill lg-pill-cyan">档案速览</span>
              <span style="font-size:12px;color:var(--ap-text-2);">核验：{{ activeBrand.lastVerified }}</span>
            </div>
            <h3 style="margin:0 0 8px !important;">{{ activeBrand.name }} · 核心规则</h3>
            <div class="lg-kv-grid">
              <div class="lg-kv-item"><div class="lg-kv-label">线路架构</div><div class="lg-kv-val">{{ activeBrand.routeType }}</div></div>
              <div class="lg-kv-item"><div class="lg-kv-label">流量倍率</div><div class="lg-kv-val">{{ activeBrand.multiplier }}</div></div>
              <div class="lg-kv-item"><div class="lg-kv-label">设备限制</div><div class="lg-kv-val">{{ activeBrand.deviceLimit }}</div></div>
              <div class="lg-kv-item"><div class="lg-kv-label">退款政策</div><div class="lg-kv-val">{{ activeBrand.refundPolicy }}</div></div>
            </div>
            <p style="margin:10px 0 0 !important;font-size:13.5px !important;color:var(--ap-text-2) !important;">
              <strong>适合人群：</strong>{{ activeBrand.suitableUsers }}
            </p>
          </div>
        </div>
      </div>

      <!-- 横向滚动品牌数据带 -->
      <div class="ap-brand-ribbon" aria-label="12 家品牌横向数据带">
        <a v-for="b in brandsData" :key="b.slug" :href="`/brands/${b.slug}/`" class="lg-card ap-ribbon-chip">
          <img :src="b.logo" :alt="b.name" width="28" height="28" style="border-radius:8px;object-fit:contain;" />
          <div>
            <div style="font-weight:700;font-size:13.5px;color:var(--ap-text);">{{ b.name }}</div>
            <div style="font-size:11.5px;color:var(--ap-text-2);">月付 {{ formatPrice(b.startingMonthlyPrice) }}</div>
          </div>
        </a>
      </div>
    </section>

    <!-- 第五屏：套餐比较中心（数据仪表盘构图） -->
    <section class="lg-section lg-panel ap-dashboard">
      <div class="lg-sec-head">
        <div>
          <span class="lg-pill lg-pill-blue" style="margin-bottom:8px;">套餐比较仪表盘</span>
          <h2 class="lg-sec-title">多品牌参数对照与单 GB 成本实时测算</h2>
          <p class="lg-sec-sub">自由勾选 2–4 家品牌，结合节点流量倍率核算真实每 GB 成本。</p>
        </div>
        <a href="/compare/" class="lg-btn-ghost">进入完整对比中心 →</a>
      </div>
      <CompareMatrix />
      <CostCalculator />
    </section>

    <!-- 第六屏：网络知识学院（百科目录式视觉） -->
    <section class="lg-section">
      <div class="lg-sec-head">
        <div>
          <h2 class="lg-sec-title">网络知识学院</h2>
          <p class="lg-sec-sub">用百科词条结构拆解跨境线路、代理协议、DNS 解析与性能指标。</p>
        </div>
        <a href="/knowledge/" class="lg-btn-ghost">浏览全部词条 →</a>
      </div>
      <div class="ap-wiki-grid">
        <a v-for="k in knowledgeCols" :key="k.href" :href="k.href" class="lg-card ap-wiki-item">
          <span class="ap-wiki-code">{{ k.code }}</span>
          <div>
            <h3 style="margin:0 0 4px !important;font-size:16px !important;">{{ k.title }}</h3>
            <p style="margin:0 !important;font-size:13.5px !important;color:var(--ap-text-2) !important;">{{ k.desc }}</p>
          </div>
        </a>
      </div>
    </section>

    <!-- 第七屏：客户端教程（步骤流程 + 软件分类） -->
    <section class="lg-section">
      <div class="lg-sec-head">
        <div>
          <h2 class="lg-sec-title">客户端安装与配置中心</h2>
          <p class="lg-sec-sub">按「选软件 → 导订阅 → 开分流」三步完成配置，覆盖桌面、移动端与路由器。</p>
        </div>
        <a href="/clients/" class="lg-btn-ghost">全部客户端教程 →</a>
      </div>
      <div class="ap-client-split">
        <div class="ap-step-col">
          <a v-for="st in clientSteps" :key="st.step" :href="st.href" class="lg-card ap-step-card">
            <span class="lg-pill lg-pill-cyan">{{ st.step }}</span>
            <h4 style="margin:6px 0 4px;">{{ st.title }}</h4>
            <p style="margin:0;font-size:13px;color:var(--ap-text-2);">{{ st.detail }}</p>
          </a>
        </div>
        <div class="ap-client-grid">
          <a v-for="cl in clientMatrix" :key="cl.href" :href="cl.href" class="lg-card ap-client-tile">
            <strong>{{ cl.name }}</strong>
            <span>{{ cl.os }}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- 第八屏 & 第九屏：AI 网络专题（编辑布局） + 故障排查（诊断入口矩阵） -->
    <section class="lg-section ap-dual-editorial">
      <div class="lg-panel" style="padding:24px;display:flex;flex-direction:column;">
        <div class="lg-sec-head" style="margin-bottom:16px;">
          <div>
            <span class="lg-pill lg-pill-cyan" style="margin-bottom:6px;">AI 网络专题</span>
            <h3 style="margin:0 !important;">AI 服务地区识别与终端代理</h3>
          </div>
          <a href="/ai/">全部 →</a>
        </div>
        <div style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;flex:1;">
          <a v-for="ai in aiEditorial" :key="ai.href" :href="ai.href" class="lg-card" style="padding:18px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px;text-decoration:none;color:var(--ap-text);flex:1;">
            <span style="font-weight:600;font-size:14.5px;">{{ ai.title }}</span>
            <span class="lg-pill lg-pill-silver">{{ ai.tag }}</span>
          </a>
        </div>
      </div>

      <div class="lg-panel" style="padding:24px;">
        <div class="lg-sec-head" style="margin-bottom:16px;">
          <div>
            <span class="lg-pill lg-pill-rose" style="margin-bottom:6px;">故障排查矩阵</span>
            <h3 style="margin:0 !important;">按常见连接症状快速定位</h3>
          </div>
          <a href="/troubleshooting/">全部 →</a>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <a v-for="d in diagnosticMatrix" :key="d.href" :href="d.href" class="lg-card" style="padding:12px 16px;text-decoration:none;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="lg-pill lg-pill-blue">{{ d.code }}</span>
              <strong style="font-size:14px;color:var(--ap-text);">{{ d.title }}</strong>
            </div>
            <div style="font-size:12.5px;color:var(--ap-text-2);margin-top:4px;">{{ d.hint }}</div>
          </a>
        </div>
      </div>
    </section>

    <!-- 第十屏：年度更新与最新文章（时间线与杂志式列表） -->
    <section class="lg-section">
      <div class="lg-sec-head">
        <div>
          <h2 class="lg-sec-title">年度更新与杂志专栏</h2>
          <p class="lg-sec-sub">持续追踪品牌资料核验日期、年度趋势观察与术语更新。</p>
        </div>
        <a href="/updates/" class="lg-btn-ghost">查看更新日志 →</a>
      </div>
      <div class="ap-mag-list">
        <a v-for="m in magazineArticles" :key="m.href" :href="m.href" class="lg-card ap-mag-row">
          <div class="ap-mag-meta">
            <span class="lg-pill lg-pill-silver">{{ m.date }}</span>
            <span class="lg-pill lg-pill-blue">{{ m.cat }}</span>
          </div>
          <strong class="ap-mag-title">{{ m.title }}</strong>
          <span class="ap-mag-arrow">阅读 →</span>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Screen 1 Hero */
.ap-hero {
  position: relative;
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: 28px;
  align-items: center;
  padding: 46px 40px;
  border-radius: var(--r-xl);
  background: var(--glass-hero);
  backdrop-filter: blur(22px);
  border: 1px solid var(--border-champagne);
  box-shadow: var(--sh-hero);
  overflow: hidden;
}

.ap-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(168, 216, 200, 0.22), transparent 70%);
  pointer-events: none;
}

.ap-hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 18px;
}

.ap-hero-h1 {
  margin: 0 0 16px;
  font-size: 36px;
  line-height: 1.28;
  letter-spacing: -0.025em;
  color: var(--ap-text);
}

.ap-hero-sub {
  margin: 0 0 26px;
  font-size: 16px;
  line-height: 1.82;
  color: var(--ap-text-2);
  max-width: 560px;
}

.ap-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* 4D Aurora Pearl Apparatus */
.ap-hero-apparatus {
  position: relative;
  min-height: 360px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 12px 0;
  transition: transform 0.25s ease-out;
}

.ap-pearl-sphere {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.ap-sphere-lg {
  width: 230px;
  height: 230px;
  background: radial-gradient(circle at 30% 28%, rgba(255, 255, 255, 0.95) 0%, rgba(200, 185, 232, 0.34) 48%, rgba(168, 216, 200, 0.26) 82%, transparent 100%);
  box-shadow: inset -12px -16px 34px rgba(217, 203, 185, 0.35), 0 20px 44px rgba(36, 58, 56, 0.06);
  top: 26px;
  right: 26px;
  animation: apFloatSlow 9s ease-in-out infinite;
}

.ap-sphere-sm {
  width: 148px;
  height: 148px;
  background: radial-gradient(circle at 35% 30%, rgba(255, 255, 255, 0.92) 0%, rgba(232, 191, 194, 0.34) 55%, rgba(217, 203, 185, 0.22) 100%);
  bottom: 24px;
  left: 22px;
  animation: apFloatAlt 11s ease-in-out infinite;
}

.ap-champagne-ring {
  position: absolute;
  border-radius: 50%;
  border: 1.5px solid rgba(217, 203, 185, 0.52);
  pointer-events: none;
}

.ap-ring-a {
  width: 320px;
  height: 320px;
  border-style: dashed;
  animation: apOrbit 42s linear infinite;
}

.ap-ring-b {
  width: 220px;
  height: 220px;
  border-color: rgba(168, 216, 200, 0.45);
  animation: apOrbit 28s linear infinite reverse;
}

.ap-glass-widget {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 340px;
  padding: 14px 18px;
  border-radius: var(--r-float);
  background: var(--glass-float);
  backdrop-filter: blur(16px);
  border: 1px solid var(--border-champagne);
  box-shadow: var(--sh-float);
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ap-glass-widget strong {
  font-size: 14.5px;
  color: var(--ap-text);
}

.ap-glass-widget span:last-child {
  font-size: 12px;
  color: var(--ap-text-2);
}

.ap-gw-mint,
.ap-gw-lavender,
.ap-gw-rose {
  animation: none;
}

/* Screen 2: 6 Pillars Grid */
.ap-pillar-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 960px) {
  .ap-pillar-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .ap-pillar-grid {
    grid-template-columns: 1fr;
  }
}

.ap-strip-card {
  padding: 20px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ap-strip-card h3 {
  margin: 4px 0 0;
  font-size: 17px;
  color: var(--ap-text);
}

.ap-strip-card p {
  margin: 0;
  font-size: 13px;
  color: var(--ap-text-2);
}

/* Screen 4 Brand Split */
.ap-brand-split {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 20px;
  align-items: stretch;
}

.ap-brand-index {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ap-idx-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--ap-text);
  font-size: 13.5px;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
}

.ap-idx-btn:hover {
  background: rgba(255, 255, 255, 0.72);
}

.ap-idx-btn.active {
  background: var(--ap-pearl);
  border-color: var(--border-mint);
  box-shadow: var(--sh-content);
  font-weight: 700;
}

.ap-idx-num {
  font-size: 12px;
  color: var(--ap-accent-deep);
  font-weight: 700;
}

.ap-idx-name {
  flex: 1;
}

.ap-idx-price {
  font-size: 12px;
  color: var(--ap-text-2);
}

.ap-brand-stagger {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  align-items: stretch;
}

.ap-stagger-detail {
  padding: 22px;
  margin-top: 0;
  display: flex;
  flex-direction: column;
}

.ap-brand-ribbon {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  padding: 16px 2px 6px;
  margin-top: 12px;
}

.ap-ribbon-chip {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: var(--r-sm);
  text-decoration: none;
}

/* Screen 5 Dashboard */
.ap-dashboard {
  padding: 28px;
  border-radius: var(--r-xl);
}

/* Screen 6 Wiki */
.ap-wiki-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 16px;
}

.ap-wiki-item {
  padding: 18px 20px;
  text-decoration: none;
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.ap-wiki-code {
  font-size: 14px;
  font-weight: 800;
  color: var(--ap-accent-deep);
  background: rgba(168, 216, 200, 0.28);
  padding: 6px 10px;
  border-radius: 12px;
}

/* Screen 7 Clients */
.ap-client-split {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 20px;
}

.ap-step-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ap-step-card {
  padding: 16px 18px;
  text-decoration: none;
  color: var(--ap-text);
}

.ap-client-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.ap-client-tile {
  padding: 16px;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 4px;
}

.ap-client-tile strong {
  font-size: 15px;
  color: var(--ap-text);
}

.ap-client-tile span {
  font-size: 12px;
  color: var(--ap-text-2);
}

/* Screen 8 & 9 */
.ap-dual-editorial {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}

/* Screen 10 Magazine */
.ap-mag-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ap-mag-row {
  padding: 16px 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  text-decoration: none;
}

.ap-mag-meta {
  display: flex;
  gap: 8px;
}

.ap-mag-title {
  flex: 1 1 320px;
  font-size: 15.5px;
  color: var(--ap-text);
}

.ap-mag-arrow {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--ap-accent-deep);
}

@media (max-width: 1024px) {
  .ap-hero {
    grid-template-columns: 1fr;
    padding: 30px 24px;
  }
  .ap-annual-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ap-brand-split,
  .ap-client-split,
  .ap-dual-editorial {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .ap-hero-h1 {
    font-size: 26px;
  }
  .ap-hero-apparatus {
    display: none;
  }
  .ap-annual-strip,
  .ap-brand-stagger,
  .ap-wiki-grid,
  .ap-client-grid {
    grid-template-columns: 1fr;
  }
  .ap-stagger-detail {
    margin-top: 0;
  }
  .ap-dashboard {
    padding: 18px 14px;
  }
}
</style>
