<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug, formatPrice, calcPerGb } from '../data/brands';
import PearlAnswerFirst from './PearlAnswerFirst.vue';
import PearlWarningPanel from './PearlWarningPanel.vue';

const props = defineProps<{
  slug: string;
}>();

const brand = computed(() => getBrandBySlug(props.slug));
</script>

<template>
  <div v-if="brand" class="pe-brand-dossier">
    <PearlAnswerFirst
      :title="`品牌档案 #${String(brand.rank).padStart(2, '0')} · ${brand.name} 核验摘要`"
      :summary="`${brand.brandPositioning}。${brand.introduction}`"
    />

    <h2>一、核心信息与线路资料</h2>
    <div class="pe-dossier-kv">
      <div class="pe-kv-cell"><span>官方入口 / 面板</span><strong>{{ brand.panelUrl || brand.officialUrl || '待核实' }}</strong></div>
      <div class="pe-kv-cell"><span>线路架构</span><strong>{{ brand.routeType }}</strong></div>
      <div class="pe-kv-cell"><span>节点地区分布</span><strong>{{ brand.regions }}</strong></div>
      <div class="pe-kv-cell"><span>流量与倍率</span><strong>{{ brand.traffic }} · {{ brand.multiplier }}</strong></div>
      <div class="pe-kv-cell"><span>并发设备限制</span><strong>{{ brand.deviceLimit }}</strong></div>
      <div class="pe-kv-cell"><span>客户端支持</span><strong>{{ brand.clients }}</strong></div>
      <div class="pe-kv-cell"><span>付款周期</span><strong>{{ brand.billingCycle }}</strong></div>
      <div class="pe-kv-cell"><span>退款与售后</span><strong>{{ brand.refundPolicy }} / {{ brand.support }}</strong></div>
    </div>

    <h2>二、公开套餐与流量配额明细（{{ brand.plansStatus }}）</h2>
    <div v-if="brand.plans.length" class="pe-dossier-table-wrap">
      <table class="pe-dossier-table">
        <thead>
          <tr>
            <th>套餐名称</th>
            <th>流量配额</th>
            <th>月付</th>
            <th>季付</th>
            <th>年付</th>
            <th>一次性</th>
            <th>月付单价</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(p, i) in brand.plans" :key="i">
            <td><strong>{{ p.name }}</strong></td>
            <td>{{ p.trafficGB ? `${p.trafficGB} GB` : '待核实' }}</td>
            <td>{{ formatPrice(p.monthPrice) }}</td>
            <td>{{ formatPrice(p.quarterPrice) }}</td>
            <td>{{ formatPrice(p.yearPrice) }}</td>
            <td>{{ formatPrice(p.onetimePrice) }}</td>
            <td>{{ calcPerGb(p.monthPrice, p.trafficGB) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else class="pe-dossier-empty">
      该品牌完整多档位套餐需注册登录官方面板后查看，当前已核验参考月付起价为 {{ formatPrice(brand.startingMonthlyPrice) }}。
    </p>

    <h2>三、优势、局限与适用场景</h2>
    <div class="pe-dossier-grid">
      <div class="pe-glass-card pe-dossier-card">
        <h3>已确认优势</h3>
        <ul><li v-for="(a, i) in brand.advantages" :key="i">{{ a }}</li></ul>
      </div>
      <div class="pe-glass-card pe-dossier-card">
        <h3>局限与待核实项</h3>
        <ul><li v-for="(l, i) in brand.limitations" :key="i">{{ l }}</li></ul>
      </div>
      <div class="pe-glass-card pe-dossier-card">
        <h3>适合人群与场景</h3>
        <p>{{ brand.suitableUsers }}</p>
      </div>
      <div class="pe-glass-card pe-dossier-card">
        <h3>不建议直接选择的情况</h3>
        <p>{{ brand.unsuitableUsers }}</p>
      </div>
    </div>

    <PearlWarningPanel
      title="购买与使用注意事项"
      :items="[
        '下单前请先通过月付小包或体验档实测本地宽带与晚高峰连通表现，确认后再考虑长周期套餐。',
        `当前退款政策记录：${brand.refundPolicy}；最终条款与实时节点倍率请以官方面板结算页为准。`
      ]"
    />

    <section v-if="brand.updateHistory?.length" class="pe-history pe-glass-card">
      <h3>品牌资料核验更新记录</h3>
      <ul class="pe-history-list">
        <li v-for="(h, idx) in brand.updateHistory" :key="idx">
          <span class="pe-history-date">{{ h.date }}</span>
          <span>{{ h.note }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.pe-dossier-kv {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin: 18px 0 28px;
}

.pe-kv-cell {
  padding: 13px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid var(--border-champagne);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.pe-kv-cell span {
  font-size: 12px;
  color: var(--ap-text-2);
}

.pe-kv-cell strong {
  font-size: 14px;
  color: var(--ap-text);
  word-break: break-word;
}

.pe-dossier-table-wrap {
  width: 100%;
  overflow-x: auto;
  border-radius: var(--r-card);
  border: 1px solid var(--border-champagne);
  background: var(--glass-content);
  box-shadow: var(--sh-content);
  margin: 16px 0 28px;
}

.pe-dossier-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 620px;
  margin: 0 !important;
  border: none !important;
  box-shadow: none !important;
}

.pe-dossier-table th,
.pe-dossier-table td {
  padding: 13px 16px;
  text-align: left;
  border-bottom: 1px solid var(--border-champagne);
  font-size: 14px;
}

.pe-dossier-table th {
  background: rgba(240, 238, 233, 0.8);
  color: var(--ap-text-2);
  font-weight: 650;
}

.pe-dossier-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin: 18px 0 26px;
}

.pe-dossier-card {
  padding: 20px 22px;
}

.pe-dossier-card h3 {
  margin-top: 0 !important;
  font-size: 17px !important;
}

.pe-dossier-card ul,
.pe-dossier-card p {
  margin-bottom: 0 !important;
  font-size: 14.5px !important;
}

.pe-history {
  margin: 24px 0;
  padding: 20px 24px;
}

.pe-history h3 {
  margin: 0 0 12px !important;
  font-size: 17px !important;
}

.pe-history-list {
  list-style: none !important;
  padding: 0 !important;
  margin: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pe-history-list li {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0 !important;
  font-size: 14px !important;
}

.pe-history-date {
  font-weight: 700;
  color: var(--ap-accent-deep);
}

@media (max-width: 768px) {
  .pe-dossier-kv,
  .pe-dossier-grid {
    grid-template-columns: 1fr;
  }
}
</style>
