import { computed } from 'vue';
import { useData } from 'vitepress';
import { getBrandBySlug } from '../data/brands';

export type PearlTemplateType = 'ranking' | 'brand' | 'knowledge';
export type PearlVisualKind = 'annual' | 'brand' | 'network' | 'client' | 'diagnostic';

export function usePearlTemplate() {
  const { page, frontmatter } = useData();

  const relPath = computed(() => (page.value.relativePath || '').replace(/\\/g, '/'));
  const isHome = computed(() => frontmatter.value.layout === 'home' || relPath.value === 'index.md');

  const template = computed<PearlTemplateType>(() => {
    const explicit = frontmatter.value.template as PearlTemplateType | undefined;
    if (explicit === 'ranking' || explicit === 'brand' || explicit === 'knowledge') {
      return explicit;
    }
    const p = relPath.value;
    if (/^(recommend|ranking|annual|compare)\//.test(p)) return 'ranking';
    if (/^(brands\/[^/]+\/|reviews\/)/.test(p)) return 'brand';
    return 'knowledge';
  });

  const visualKind = computed<PearlVisualKind>(() => {
    const explicit = frontmatter.value.visualKind as PearlVisualKind | undefined;
    if (explicit) return explicit;
    const p = relPath.value;
    if (/^(recommend|ranking|annual|compare)\//.test(p)) return 'annual';
    if (/^(brands|reviews)\//.test(p)) return 'brand';
    if (/^(clients|tools)\//.test(p)) return 'client';
    if (/^(troubleshooting|guide|faq|updates)\//.test(p)) return 'diagnostic';
    return 'network';
  });

  const templateLabel = computed(() => {
    if (template.value === 'ranking') return '年度推荐 · 决策专题';
    if (template.value === 'brand') return '品牌档案 · 独立评测';
    if (visualKind.value === 'client') return '客户端指南 · 操作手册';
    if (visualKind.value === 'diagnostic') return '故障排查 · 实操百科';
    return '网络科普 · 知识百科';
  });

  const brandSlug = computed<string | null>(() => {
    if (typeof frontmatter.value.brandSlug === 'string') return frontmatter.value.brandSlug;
    const m = relPath.value.match(/^brands\/([^/]+)\//);
    if (m && getBrandBySlug(m[1])) return m[1];
    if (relPath.value.startsWith('reviews/edge-node')) return 'edge-node';
    return null;
  });

  const isTroubleshooting = computed(() => relPath.value.startsWith('troubleshooting/'));

  return {
    relPath,
    isHome,
    template,
    visualKind,
    templateLabel,
    brandSlug,
    isTroubleshooting
  };
}
