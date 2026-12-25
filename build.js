// รวม Tailwind CSS และฟอนต์ลงใน index.html ไฟล์เดียว (npm run build)
const fs = require('fs');
const { execFileSync } = require('child_process');

const css = execFileSync(process.execPath, ['node_modules/tailwindcss/lib/cli.js', '-i', 'src/input.css', '--minify'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const ranges = {
  thai: 'U+02D7,U+0303,U+0331,U+0E01-0E5B,U+200C-200D,U+25CC',
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122',
};
const faces = [['Sarabun', 400], ['Sarabun', 600], ['Prompt', 500], ['Prompt', 600]].flatMap(([family, weight]) =>
  Object.entries(ranges).map(([subset, range]) => {
    const name = family.toLowerCase();
    const data = fs.readFileSync(`node_modules/@fontsource/${name}/files/${name}-${subset}-${weight}-normal.woff2`, 'base64');
    return `@font-face{font-family:${family};font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${data}) format("woff2");unicode-range:${range}}`;
  })).join('\n');

const html = fs.readFileSync('src/index.html', 'utf8').replace('/*__BUILD_CSS__*/', () => faces + '\n' + css);
fs.writeFileSync('index.html', html);
console.log(`index.html ${(html.length / 1024).toFixed(0)} KB`);
