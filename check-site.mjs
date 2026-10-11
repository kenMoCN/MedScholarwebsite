import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
const missing = [];

for (const [, , value] of html.matchAll(/\b(?:src|href)=(['"])(.*?)\1/g)) {
  if (/^(https?:|mailto:|tel:|data:)/.test(value)) continue;
  if (value.startsWith('#')) {
    if (!ids.has(value.slice(1))) missing.push(`缺少锚点: ${value}`);
    continue;
  }
  const relative = value.split('#', 1)[0].split('?', 1)[0];
  if (!relative) continue;
  const target = path.resolve(root, relative);
  if (!target.startsWith(root + path.sep) || !fs.existsSync(target)) {
    missing.push(`缺少资源: ${value}`);
  }
}

const required = ['why', 'features', 'architecture', 'demo', 'start', 'download'];
for (const id of required) if (!ids.has(id)) missing.push(`缺少板块: ${id}`);
const downloadUrl = 'https://github.com/kenMoCN/MedScholar/releases/download/MedScholar/MedScholar_Setup_Win64.exe';
if (!html.includes(`href="${downloadUrl}"`)) missing.push('下载按钮未指向指定的 GitHub Releases 地址');

if (missing.length) {
  console.error(missing.join('\n'));
  process.exitCode = 1;
} else {
  console.log('静态资源、导航与下载链接检查通过。');
}
