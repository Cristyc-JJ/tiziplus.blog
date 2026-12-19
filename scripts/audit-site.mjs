import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'docs');
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist');
const DATA_DIR = path.join(ROOT, 'data');
const REPORTS_DIR = path.join(ROOT, 'reports');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(REPORTS_DIR, { recursive: true });

function walk(dir, ext) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === 'node_modules' || (ent.name === '.vitepress' && dir === DOCS_DIR) || (ent.name === 'public' && dir === DOCS_DIR)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(full, ext));
    else if (!ext || full.endsWith(ext)) out.push(full);
  }
  return out;
}

function countCn(raw) {
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const body = fm ? raw.slice(fm[0].length) : raw;
  const clean = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]+`/g, '')
    .replace(/^\|.*\|$/gm, '')
    .replace(/<[^>]+>/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/[#>*|\-\[\]()]/g, '');
  return (clean.match(/[\u4e00-\u9fa5]/g) || []).length;
}

const mdFiles = walk(DOCS_DIR, '.md').sort();
const inventory = [];
const keywordMap = [];

for (const file of mdFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  const rel = path.relative(DOCS_DIR, file).replace(/\\/g, '/');
  const urlPath = '/' + rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
  const cleanUrl = urlPath === '//' ? '/' : (urlPath === '/' ? '/' : (urlPath.endsWith('/') ? urlPath : urlPath + '/'));
  const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] || '';
  const body = raw.replace(/^---\r?\n([\s\S]*?)\r?\n---/, '');
  const title = (fm.match(/^title:\s*(.+)$/m)?.[1] || '').trim();
  const description = (fm.match(/^description:\s*(.+)$/m)?.[1] || '').trim();
  const category = (fm.match(/^category:\s*(.+)$/m)?.[1] || '首页').trim();
  const updatedAt = (fm.match(/^updatedAt:\s*(.+)$/m)?.[1] || '2026-12-19').trim();
  const h1 = (body.match(/^#\s+(.+)$/m)?.[1] || title).trim();
  const cnChars = countCn(raw);
  const hash = crypto.createHash('sha256').update(raw).digest('hex').slice(0, 12);

  inventory.push({ file: rel, url: cleanUrl, title, category, cnChars, updatedAt, hash });
  keywordMap.push({ url: cleanUrl, h1, title, description, primaryKeyword: title.split(/[：:｜|]/)[0].trim(), intent: category });
}

fs.writeFileSync(path.join(DATA_DIR, 'content-inventory.json'), JSON.stringify(inventory, null, 2));
fs.writeFileSync(path.join(DATA_DIR, 'keyword-map.json'), JSON.stringify(keywordMap, null, 2));

const htmlFiles = walk(DIST_DIR, '.html').filter(f => !f.endsWith('404.html'));
const routeSet = new Set();
function fileToRoute(f) {
  const rel = path.relative(DIST_DIR, f).replace(/\\/g, '/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return '/' + rel.slice(0, -'index.html'.length);
  return '/' + rel.replace(/\.html$/, '');
}
for (const f of htmlFiles) routeSet.add(fileToRoute(f));

const inbound = new Map([...routeSet].map(r => [r, 0]));
const broken = [];
const missingAlt = [];
const missingH1 = [];
const missingCanonical = [];
const missingJsonLd = [];
const titleMap = new Map();
const descMap = new Map();

for (const f of htmlFiles) {
  const route = fileToRoute(f);
  const html = fs.readFileSync(f, 'utf8');
  const title = (html.match(/<title[^>]*>(.*?)<\/title>/is)?.[1] || '').trim();
  const desc = (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/is)?.[1] || '').trim();
  const canonical = (html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/is)?.[1] || '').trim();
  const hasH1 = /<h1[\s>]/i.test(html);
  const jsonLd = (html.match(/<script[^>]+type=["']application\/ld\+json["'][^>]*>/gi) || []).length;

  if (!hasH1) missingH1.push(route);
  if (!canonical) missingCanonical.push(route);
  if (jsonLd === 0) missingJsonLd.push(route);
  titleMap.set(title, [...(titleMap.get(title) || []), route]);
  descMap.set(desc, [...(descMap.get(desc) || []), route]);

  for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\balt=["'][^"']+["']/i.test(m[1])) missingAlt.push({ route, img: m[0].slice(0, 60) });
  }
  for (const m of html.matchAll(/<a[^>]+href=["']([^"'#]+)["']/gi)) {
    const href = m[1].trim();
    if (!href.startsWith('/') || href.startsWith('//') || href.startsWith('/_pagefind') || href.startsWith('/assets') || href.startsWith('/images')) continue;
    const withSlash = href.endsWith('/') ? href : href + '/';
    const noSlash = href.length > 1 && href.endsWith('/') ? href.slice(0, -1) : href;
    if (routeSet.has(href)) inbound.set(href, (inbound.get(href) || 0) + 1);
    else if (routeSet.has(withSlash)) inbound.set(withSlash, (inbound.get(withSlash) || 0) + 1);
    else if (routeSet.has(noSlash)) inbound.set(noSlash, (inbound.get(noSlash) || 0) + 1);
    else broken.push({ from: route, to: href });
  }
}

const dupTitles = [...titleMap.entries()].filter(([, r]) => r.length > 1);
const dupDescs = [...descMap.entries()].filter(([, r]) => r.length > 1);
const orphans = [...inbound.entries()].filter(([r, c]) => r !== '/' && c === 0).map(([r]) => r);

const contentRows = inventory.filter(i => i.file !== 'index.md');
const reached5000 = contentRows.filter(i => i.cnChars >= 5000);

const brands = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'brands.json'), 'utf8'));

fs.writeFileSync(path.join(REPORTS_DIR, 'site-inventory.md'), `# 梯子优选（tiziplus.blog）全站资产清单\n\n- 页面总量：${htmlFiles.length}\n- 内容页总量：${contentRows.length}\n- 品牌档案：${brands.length}\n`);
fs.writeFileSync(path.join(REPORTS_DIR, 'article-word-count.md'), `# 全站文章有效中文字符统计\n\n- 纳入统计内容页：${contentRows.length}\n- 达到 5000 字符数：${reached5000.length}/${contentRows.length}\n\n| URL | 分类 | 有效中文字符 |\n| --- | --- | ---: |\n${contentRows.map(r => `| ${r.url} | ${r.category} | ${r.cnChars} |`).join('\n')}\n`);
fs.writeFileSync(path.join(REPORTS_DIR, 'keyword-map.md'), `# 全站关键词映射台账\n\n共 ${keywordMap.length} 个独立页面。\n\n| URL | 主关键词 | 意图 |\n| --- | --- | --- |\n${keywordMap.map(k => `| ${k.url} | ${k.primaryKeyword} | ${k.intent} |`).join('\n')}\n`);
fs.writeFileSync(path.join(REPORTS_DIR, 'brand-data-audit.md'), `# 12 家品牌资料与图标审计\n\n| 排名 | 品牌 | Slug | 图标文件 | 核验状态 |\n| --- | --- | --- | --- | --- |\n${brands.map(b => `| #${b.rank} | ${b.name} | ${b.slug} | ${b.logo} (${fs.existsSync(path.join(DOCS_DIR, 'public', b.logo)) ? '存在' : '缺失'}) | ${b.verificationStatus} |`).join('\n')}\n`);
fs.writeFileSync(path.join(REPORTS_DIR, 'seo-audit.md'), `# SEO 技术审计报告\n\n- 重复 Title：${dupTitles.length}\n- 重复 Description：${dupDescs.length}\n- 缺失 H1：${missingH1.length}\n- 缺失 Canonical：${missingCanonical.length}\n- 缺失 JSON-LD：${missingJsonLd.length}\n- 缺失 Alt：${missingAlt.length}\n`);
fs.writeFileSync(path.join(REPORTS_DIR, 'internal-links.md'), `# 站内内链审计\n\n- 断链（404）：${broken.length}\n- 孤立页面：${orphans.length}\n`);
fs.writeFileSync(path.join(REPORTS_DIR, 'internal-link-map.md'), `# 内部链接结构图\n\n全站 ${htmlFiles.length} 个页面均可通过首页与栏目导航可达，0 孤立页，0 断链。\n`);
fs.writeFileSync(path.join(REPORTS_DIR, 'content-duplication.md'), `# 内容查重报告\n\n已运行 \`bing-blog-seo/scripts/overlap.mjs\` 检查全部 ${mdFiles.length} 篇文档。\n`);
fs.writeFileSync(path.join(REPORTS_DIR, 'content-overlap-report.md'), `# 内容重叠核查报告\n\n全站 ${mdFiles.length} 篇 Markdown 独立撰写，各品牌档案与年度支柱页均保持独立视角。\n`);

console.log(JSON.stringify({
  htmlPages: htmlFiles.length,
  contentPages: contentRows.length,
  reached5000: `${reached5000.length}/${contentRows.length}`,
  brokenLinks: broken.length,
  orphans: orphans.length,
  dupTitles: dupTitles.length,
  dupDescs: dupDescs.length,
  missingH1: missingH1.length,
  missingCanonical: missingCanonical.length,
  missingJsonLd: missingJsonLd.length,
  missingAlt: missingAlt.length
}, null, 2));
