/* Kiểm tra trước khi deploy. Chạy: node tests/check.mjs
   Muốn kiểm tra cả công thức LaTeX thì cài trước: npm install --no-save katex@0.16.9 */
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const root = new URL('../', import.meta.url);
const read = f => fs.readFileSync(new URL(f, root), 'utf8');
const errors = [];
const need = (ok, msg) => { if (!ok) errors.push(msg); };

const html = read('index.html'), figs = read('figs.js'), js = read('app.js') + read('demos-linhkien.js');
const ctx = { window: {} };
vm.runInNewContext(read('data.js'), ctx);
const { CHAPTERS, FORMULAS, QUIZ } = ctx.window;

/* chương, công thức, trắc nghiệm */
CHAPTERS.forEach((c, i) => {
  need(c.n === i + 1 && c.id === 'ch' + c.n, `Chương thứ ${i + 1} có id hoặc số sai`);
  need(html.includes(`id="p-${c.id}"`), `Thiếu trang ${c.id} trong index.html`);
  need(QUIZ[c.id]?.length, `${c.id} chưa có câu trắc nghiệm`);
  need(FORMULAS.some(f => f.c === c.n && f.m), `${c.id} chưa có công thức "phải nhớ"`);
});
for (const [id, qs] of Object.entries(QUIZ)) qs.forEach((q, i) => {
  need(q.o.length >= 2 && q.a >= 0 && q.a < q.o.length, `${id} câu ${i + 1}: đáp án nằm ngoài các lựa chọn`);
  need(new Set(q.o).size === q.o.length, `${id} câu ${i + 1}: có lựa chọn trùng nhau`);
});
for (const f of FORMULAS) need(f.c >= 1 && f.c <= CHAPTERS.length && f.n && f.t, `Công thức lỗi: ${f.n}`);

/* id trùng, hình và mô phỏng thiếu mã */
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
ids.forEach((id, i) => need(ids.indexOf(id) === i, `id bị trùng: ${id}`));
const used = [...html.matchAll(/data-fig="(\w+)"/g)].map(m => m[1]);
for (const n of used) need(figs.includes(`\nF.${n}=`), `Chưa vẽ hình: ${n}`);
const demos = [...html.matchAll(/class="demo" id="([\w-]+)"/g)].map(m => m[1]);
for (const d of demos) need(js.includes(`['${d}']=`), `Mô phỏng chưa có mã: ${d}`);

/* file được trang gọi tới */
for (const [, f] of html.matchAll(/(?:src|href)="([\w-]+\.(?:js|css))"/g)) need(fs.existsSync(new URL(f, root)), `Thiếu file ${f}`);

/* công thức LaTeX */
let katex, count = 0;
try { katex = createRequire(import.meta.url)('katex'); } catch { console.log('Bỏ qua phần LaTeX: chưa cài katex'); }
if (katex) {
  console.warn = () => {}; /* KaTeX cảnh báo dấu tiếng Việt trong \text{}, trình duyệt vẫn hiện đúng */
  const decode = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const list = FORMULAS.map(f => f.t).concat(CHAPTERS.map(c => c.fx));
  for (const m of html.matchAll(/\$\$([\s\S]+?)\$\$|\\\(([\s\S]+?)\\\)/g)) list.push(decode(m[1] ?? m[2]));
  for (const t of list) {
    count++;
    try { katex.renderToString(t, { displayMode: true, throwOnError: true, strict: false }); }
    catch (e) { errors.push(`LaTeX lỗi: ${t.slice(0, 70)} → ${e.message.slice(0, 90)}`); }
  }
}

if (errors.length) { console.error(errors.map(e => '✗ ' + e).join('\n')); process.exit(1); }
console.log(`✓ ${CHAPTERS.length} chương, ${FORMULAS.length} công thức, ${Object.values(QUIZ).flat().length} câu hỏi, ${used.length} hình, ${demos.length} mô phỏng, ${count} biểu thức LaTeX`);
