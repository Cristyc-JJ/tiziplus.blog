import { defineConfig } from 'vitepress';
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://tiziplus.blog';
const SITE_NAME = '梯子优选';

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: ':title｜梯子优选',
  description: '梯子优选（tiziplus.blog）让每一次选择，都有清晰依据：2026-2027 梯子推荐榜、12 家机场品牌库、套餐对比、网络科普与故障排查。',
  appearance: false,
  lastUpdated: true,

  sitemap: {
    hostname: SITE_URL
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '梯子优选 RSS', href: `${SITE_URL}/feed.xml` }],
    ['meta', { name: 'theme-color', content: '#6F9F8B' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }]
  ],

  transformHead({ pageData }) {
    const rel = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
    const canonicalPath = rel === '' ? '/' : `/${rel.endsWith('/') ? rel : rel + '/'}`;
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;
    const title = pageData.title || SITE_NAME;
    const description =
      pageData.description ||
      '梯子优选（tiziplus.blog）让每一次选择，都有清晰依据。';

    const tags: any[] = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: canonicalUrl }]
    ];

    const schemas: Record<string, any>[] = [];
    if (canonicalPath === '/') {
      schemas.push({ '@context': 'https://schema.org', '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/images/logo.svg` });
      schemas.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: SITE_URL, inLanguage: 'zh-CN' });
    } else {
      const segs = canonicalPath.split('/').filter(Boolean);
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` },
          ...segs.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 2,
            name: i === segs.length - 1 ? title : s,
            item: `${SITE_URL}/${segs.slice(0, i + 1).join('/')}/`
          }))
        ]
      });
      if (canonicalPath.startsWith('/ranking')) {
        schemas.push({ '@context': 'https://schema.org', '@type': 'ItemList', name: title, description, url: canonicalUrl });
      } else {
        schemas.push({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description,
          url: canonicalUrl,
          dateModified: pageData.frontmatter?.updatedAt || '2026-12-19',
          publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL }
        });
      }
    }

    for (const s of schemas) tags.push(['script', { type: 'application/ld+json' }, JSON.stringify(s)]);
    return tags;
  },

  themeConfig: {
    logo: { src: '/images/logo.svg', alt: '梯子优选' },
    siteTitle: SITE_NAME,
    search: { provider: 'local' },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    nav: [
      { text: '首页', link: '/' },
      {
        text: '梯子选择研究',
        items: [
          { text: '选择研究总览', link: '/recommend/' },
          { text: '2026 梯子推荐榜', link: '/recommend/2026/' },
          { text: '综合选型参考榜', link: '/ranking/' },
          { text: '选购五步指南', link: '/guide/' }
        ]
      },
      {
        text: '品牌识别库',
        items: [
          { text: '机场品牌库（12家）', link: '/brands/' },
          { text: '重点档案：边缘节点', link: '/brands/edge-node/' },
          { text: '品牌横向评测', link: '/reviews/brand-comparison/' }
        ]
      },
      {
        text: '套餐经济学',
        items: [
          { text: '套餐对比中心', link: '/compare/' },
          { text: '流量倍率与隐形消耗', link: '/compare/multiplier/' },
          { text: '单 GB 成本计算器', link: '/tools/' }
        ]
      },
      {
        text: '技术百科',
        items: [
          { text: '网络科普百科', link: '/knowledge/' },
          { text: '跨境线路架构', link: '/knowledge/line/' },
          { text: '梯子术语词典', link: '/dictionary/' }
        ]
      },
      {
        text: '使用实验室',
        items: [
          { text: '客户端配置指南', link: '/clients/' },
          { text: 'AI 平台网络专题', link: '/ai/' },
          { text: '故障排查实验室', link: '/troubleshooting/' }
        ]
      },
      {
        text: '年度观察',
        items: [
          { text: '年度行业观察报告', link: '/annual/' },
          { text: '2027 协议演进观察', link: '/recommend/2027/' },
          { text: '品牌资料更新日志', link: '/updates/' }
        ]
      }
    ],
    sidebar: {
      '/recommend/': [
        {
          text: '梯子推荐专题',
          items: [
            { text: '推荐中心总览', link: '/recommend/' },
            { text: '2026 梯子推荐榜', link: '/recommend/2026/' },
            { text: '2027 梯子推荐榜', link: '/recommend/2027/' },
            { text: '新手梯子推荐', link: '/recommend/beginner/' },
            { text: '好用的梯子推荐', link: '/recommend/good/' },
            { text: '长期使用参考', link: '/recommend/long-term/' }
          ]
        }
      ],
      '/ranking/': [
        {
          text: '梯子排行榜',
          items: [
            { text: '综合推荐榜', link: '/ranking/' },
            { text: '高速梯子榜', link: '/ranking/high-speed/' },
            { text: '稳定梯子榜', link: '/ranking/stable/' },
            { text: '性价比排行榜', link: '/ranking/value/' },
            { text: '便宜梯子榜', link: '/ranking/budget/' },
            { text: '机场品牌榜', link: '/ranking/airport/' }
          ]
        }
      ],
      '/brands/': [
        {
          text: '12 家机场品牌库',
          items: [
            { text: '全部品牌总览', link: '/brands/' },
            { text: '01. 边缘节点（唯一主推）', link: '/brands/edge-node/' },
            { text: '02. 极连云', link: '/brands/jilianyun/' },
            { text: '03. 光年梯', link: '/brands/guangnianti/' },
            { text: '04. 速界', link: '/brands/sujie/' },
            { text: '05. 快狸', link: '/brands/kuaili/' },
            { text: '06. 可信云', link: '/brands/ke-xin-yun/' },
            { text: '07. 云界线', link: '/brands/yunjiexian/' },
            { text: '08. 大佬云', link: '/brands/dalaoyun/' },
            { text: '09. 环球梯', link: '/brands/huanqiuti/' },
            { text: '10. 闪电鼠', link: '/brands/shandianshu/' },
            { text: '11. 榴莲云', link: '/brands/liulianyun/' },
            { text: '12. 神行加速', link: '/brands/shenxing/' }
          ]
        }
      ],
      '/reviews/': [
        {
          text: '品牌评测',
          items: [
            { text: '评测总览', link: '/reviews/' },
            { text: '边缘节点深度评测', link: '/reviews/edge-node/' },
            { text: '多品牌横向比较', link: '/reviews/brand-comparison/' }
          ]
        }
      ],
      '/compare/': [
        {
          text: '套餐对比',
          items: [
            { text: '套餐对比总览', link: '/compare/' },
            { text: '月付套餐对比', link: '/compare/monthly/' },
            { text: '年付套餐对比', link: '/compare/annual/' },
            { text: '流量与不限时对比', link: '/compare/traffic/' },
            { text: '流量倍率对比', link: '/compare/multiplier/' }
          ]
        }
      ],
      '/guide/': [
        {
          text: '选购指南',
          items: [
            { text: '选购指南总览', link: '/guide/' },
            { text: '新手选购指南', link: '/guide/beginner/' },
            { text: '价格与周期分析', link: '/guide/pricing/' },
            { text: '流量规划指南', link: '/guide/traffic/' },
            { text: '退款与售后规则', link: '/guide/refund/' },
            { text: '风险与避坑清单', link: '/guide/risk/' }
          ]
        }
      ],
      '/knowledge/': [
        {
          text: '网络科普百科',
          items: [
            { text: '科普总览', link: '/knowledge/' },
            { text: '线路架构（IPLC/IEPL/BGP）', link: '/knowledge/line/' },
            { text: '代理与 VPN 原理', link: '/knowledge/proxy/' },
            { text: 'DNS 解析与泄漏', link: '/knowledge/dns/' },
            { text: '住宅 IP 与机房 IP', link: '/knowledge/ip/' },
            { text: 'TCP/TLS/QUIC 协议', link: '/knowledge/protocol/' },
            { text: '延迟、抖动与丢包', link: '/knowledge/network-performance/' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '客户端教程',
          items: [
            { text: '客户端中心', link: '/clients/' },
            { text: 'Clash Verge Rev', link: '/clients/clash-verge/' },
            { text: 'Shadowrocket', link: '/clients/shadowrocket/' },
            { text: 'Stash', link: '/clients/stash/' },
            { text: 'v2rayN', link: '/clients/v2rayn/' },
            { text: 'sing-box', link: '/clients/sing-box/' },
            { text: 'Surge', link: '/clients/surge/' },
            { text: 'Quantumult X', link: '/clients/quantumult-x/' },
            { text: 'OpenClash', link: '/clients/openclash/' }
          ]
        }
      ],
      '/ai/': [
        {
          text: 'AI 网络专题',
          items: [
            { text: 'AI 网络总览', link: '/ai/' },
            { text: 'ChatGPT 网络排查', link: '/ai/chatgpt/' },
            { text: 'Gemini 网络排查', link: '/ai/gemini/' },
            { text: 'Claude 网络排查', link: '/ai/claude/' },
            { text: 'Codex 终端代理', link: '/ai/codex/' }
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: '故障排查中心',
          items: [
            { text: '排障总览', link: '/troubleshooting/' },
            { text: '节点超时排查', link: '/troubleshooting/timeout/' },
            { text: 'DNS 解析异常', link: '/troubleshooting/dns/' },
            { text: '订阅更新失败', link: '/troubleshooting/subscription/' },
            { text: '晚高峰连接缓慢', link: '/troubleshooting/slow/' },
            { text: 'TUN 虚拟网卡故障', link: '/troubleshooting/tun/' }
          ]
        }
      ]
    },
    footer: {
      message: '梯子优选 · 让每一次选择，都有清晰依据（商业推广入口已明确标识）',
      copyright: '© 2026 tiziplus.blog'
    }
  },

  async buildEnd(siteConfig) {
    const items = [
      { title: '2026 梯子推荐榜：好用、稳定、高速梯子与机场品牌全面比较', url: `${SITE_URL}/recommend/2026/`, desc: '2026 年主流梯子与机场品牌套餐、倍率与客户端兼容全解析。' },
      { title: '2027 梯子推荐榜：年度品牌观察、机场套餐比较与选购指南', url: `${SITE_URL}/recommend/2027/`, desc: '面向 2027 年协议演进与双线容灾的选购指南。' },
      { title: '边缘节点（EdgeNova）深度评测', url: `${SITE_URL}/reviews/edge-node/`, desc: '全线 IPLC 专线、10 档公开套餐与 x1 倍率深度评测。' },
      { title: '12 家机场品牌资料库', url: `${SITE_URL}/brands/`, desc: '12 家主流品牌核验档案、官方 Logo 与套餐参数对照。' }
    ];
    const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_NAME}</title>
    <link>${SITE_URL}/</link>
    <description>梯子优选（tiziplus.blog）：让每一次选择，都有清晰依据。</description>
    <language>zh-CN</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items.map(i => `    <item>
      <title><![CDATA[${i.title}]]></title>
      <link>${i.url}</link>
      <guid>${i.url}</guid>
      <description><![CDATA[${i.desc}]]></description>
    </item>`).join('\n')}
  </channel>
</rss>\n`;
    fs.writeFileSync(path.join(siteConfig.outDir, 'feed.xml'), rss, 'utf8');
  }
});
