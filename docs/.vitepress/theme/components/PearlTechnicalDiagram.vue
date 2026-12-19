<script setup lang="ts">
withDefaults(defineProps<{
  kind?: 'line' | 'protocol' | 'dns' | 'diagnostic';
  caption?: string;
}>(), {
  kind: 'line',
  caption: '传输路径与核心节点结构示意'
});
</script>

<template>
  <figure class="pe-diagram pe-glass-card">
    <div class="pe-diagram-head">
      <span class="lg-pill lg-pill-cyan">原理示意图</span>
      <span class="pe-diagram-cap">{{ caption }}</span>
    </div>

    <div class="pe-diagram-grid">
      <div class="pe-diag-box">
        <span class="pe-diag-tag">01 · 本地终端</span>
        <strong>客户端规则分流</strong>
        <small>Rule / TUN 接管请求</small>
      </div>
      <div class="pe-diag-conn">→</div>
      <div class="pe-diag-box is-mid">
        <span class="pe-diag-tag">02 · 接入与传输</span>
        <strong>{{ kind === 'dns' ? 'Fake-IP / DoH 解析' : kind === 'protocol' ? 'TLS / QUIC 加密隧道' : 'BGP 多线 / IPLC 专线' }}</strong>
        <small>{{ kind === 'diagnostic' ? '校验时间与端口连通' : '绕开晚高峰公网拥塞' }}</small>
      </div>
      <div class="pe-diag-conn">→</div>
      <div class="pe-diag-box">
        <span class="pe-diag-tag">03 · 海外落地</span>
        <strong>目标服务响应</strong>
        <small>稳定低抖动返回数据</small>
      </div>
    </div>
  </figure>
</template>

<style scoped>
.pe-diagram {
  margin: 28px 0;
  padding: 20px 22px;
}

.pe-diagram-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.pe-diagram-cap {
  font-size: 13.5px;
  font-weight: 650;
  color: var(--ap-text);
}

.pe-diagram-grid {
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr;
  gap: 10px;
  align-items: center;
}

.pe-diag-box {
  padding: 14px;
  border-radius: 16px;
  background: var(--ap-bg);
  border: 1px solid var(--border-champagne);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pe-diag-box.is-mid {
  background: rgba(168, 216, 200, 0.16);
  border-color: var(--border-mint);
}

.pe-diag-tag {
  font-size: 11px;
  font-weight: 700;
  color: var(--ap-accent-deep);
}

.pe-diag-box strong {
  font-size: 14px;
  color: var(--ap-text);
}

.pe-diag-box small {
  font-size: 12px;
  color: var(--ap-text-2);
}

.pe-diag-conn {
  font-size: 18px;
  font-weight: 700;
  color: var(--ap-accent);
  text-align: center;
}

@media (max-width: 768px) {
  .pe-diagram-grid {
    grid-template-columns: 1fr;
  }
  .pe-diag-conn {
    transform: rotate(90deg);
  }
}
</style>
