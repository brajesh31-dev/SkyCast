'use strict';

const fs = require('fs');
const path = require('path');

function listMarkdown(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const target = path.join(directory, entry.name);
    if (entry.isDirectory()) return listMarkdown(target);
    return entry.name.endsWith('.md') ? [target] : [];
  });
}

const markdown = fs.readdirSync('.').filter(name => name.endsWith('.md'))
  .concat(listMarkdown('docs'), listMarkdown('.github'));
const failures = [];

for (const file of markdown) {
  const content = fs.readFileSync(file, 'utf8');
  if ((content.match(/^\s*```/gm) || []).length % 2) failures.push(file + ': unclosed fenced block');
  const prose = content.replace(/^```[^\n]*\n[\s\S]*?^```[ \t]*$/gm, '');
  for (const [, target] of prose.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^[a-z]+:|^\/\//i.test(target)) continue;
    const [relative, anchor] = target.split('#');
    const destination = relative ? path.resolve(path.dirname(file), decodeURIComponent(relative)) : file;
    if (!fs.existsSync(destination)) {
      failures.push(file + ': missing link ' + target);
    } else if (anchor && destination.endsWith('.md')) {
      const headings = [...fs.readFileSync(destination, 'utf8').matchAll(/^#{1,6}\s+(.+)$/gm)]
        .map(match => match[1].trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-'));
      if (!headings.includes(decodeURIComponent(anchor))) failures.push(file + ': missing heading ' + target);
    }
  }
}

for (const file of ['src/Weather.jsx', 'public/index.html', '.env.example']) {
  const source = fs.readFileSync(file, 'utf8');
  if (/(?:appid=|(?:OPENWEATHER_API_KEY|\bkey)\s*[:=]\s*['"]?)[a-f\d]{32}\b/i.test(source)) {
    failures.push(file + ': possible hardcoded OpenWeather credential');
  }
}

if (process.argv.includes('--build')) {
  const html = fs.readFileSync('build/index.html', 'utf8');
  if (html.includes('%PUBLIC_URL%')) failures.push('Unresolved public URL');
  for (const match of html.matchAll(/(?:src|href)="(\/SkyCast\/[^"]+)"/g)) {
    if (!fs.existsSync(path.join('build', match[1].slice('/SkyCast/'.length)))) failures.push('Missing asset ' + match[1]);
  }
  if (!html.includes('/SkyCast/static/js/')) failures.push('Incorrect Pages JavaScript path');
  for (const asset of ['404.html', 'sitemap.xml', 'robots.txt', 'humans.txt', 'social-preview.png']) {
    if (!fs.existsSync(path.join('build', asset))) failures.push('Missing public file ' + asset);
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Validated repository checks across ' + markdown.length + ' Markdown files.');
}
