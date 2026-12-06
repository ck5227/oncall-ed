/* 本機測試用的假後端:和 backend/Code.gs 用同一套通訊格式,資料只放在記憶體。
   用法:node backend/mock-server.js [埠號,預設 8790]。教師金鑰固定為 test-key(只供本機測試)。 */
const http = require('http');
const port = Number(process.argv[2]) || 8790; const KEY = 'test-key'; const store = [];
const send = (res, o) => { res.writeHead(200, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' }); res.end(JSON.stringify(o)); };
http.createServer((req, res) => {
  if (req.method === 'GET') return send(res, { ok: true, service: 'oncall-ed-mock', version: 1, count: store.length });
  if (req.method !== 'POST') { res.writeHead(405, { 'Access-Control-Allow-Origin': '*' }); return res.end(); }
  let body = ''; req.on('data', (c) => { body += c; if (body.length > 1e6) req.destroy(); });
  req.on('end', () => {
    let d; try { d = JSON.parse(body); } catch (e) { return send(res, { ok: false, why: 'error' }); }
    if (d.action === 'list') return send(res, d.key === KEY ? { ok: true, sheets: store.map((r) => r.sheet) } : { ok: false, why: 'key' });
    /* 假的 Grok 代理:用字面重疊挑題目,只供本機畫面測試(不呼叫 xAI) */
    if (d.action === 'grok') {
      const m = d.body && d.body.messages; const sys = String(m && m[0] && m[0].content || ''); let items = []; try { items = JSON.parse(sys.slice(sys.indexOf('Items:\n') + 7)); } catch (e) { /* ignore */ }
      const q = String(m && m[1] && m[1].content || ''); const grams = (s) => { const g = new Set(); for (let i = 0; i < s.length - 1; i++) g.add(s.slice(i, i + 2).toLowerCase()); return g; };
      const gq = grams(q); let best = null, bs = 0; for (const it of items) { let n = 0; for (const g of grams(it.question_zh + ' ' + it.question_en)) if (gq.has(g)) n++; if (n > bs) { bs = n; best = it; } }
      const out = { id: bs >= 2 ? best.id : null };
      return send(res, { choices: [{ message: { content: JSON.stringify(out) } }] });
    }
    if (d.action === 'reset' && d.key === KEY) { store.length = 0; return send(res, { ok: true }); }
    const sheet = String(d.sheet || ''); if (!/^OCED1\.[0-9A-Z-]+\..+/.test(sheet) || sheet.length > 400000) return send(res, { ok: false, why: 'format' });
    store.push({ received: new Date().toISOString(), who: String(d.who || '').slice(0, 40), track: d.track, phase: d.phase, form: d.form, total: d.total, sheet });
    send(res, { ok: true });
  });
}).listen(port, () => console.log('mock backend on http://localhost:' + port));
