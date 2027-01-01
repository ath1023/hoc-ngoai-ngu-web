// Robot bấm qua mọi bài học, đề và trang.
// Chạy: python3 -m http.server 8802, rồi node tools/robot.js [địa chỉ]
const { chromium } = require('playwright');
const DIA_CHI = process.argv[2] || 'http://localhost:8802/';
let loi = 0;
const E = (...a) => { loi++; console.log('LỖI', ...a); };

// Chạy trong trang: tìm phần tử tràn ngang và nút quá nhỏ
function doTrang() {
  window.tran = () => {
    const W = innerWidth, o = [], coMan = document.querySelector('#over');
    document.querySelectorAll('#over *, main *, .pop *').forEach(e => {
      if (coMan && !e.closest('#over, .pop')) return;
      if (e.closest('.hero .seg, .pills, svg, .tb, .vh, .hero')) return;
      const r = e.getBoundingClientRect();
      if (r.width && (r.right > W + 1.5 || r.left < -1.5)) o.push(e.tagName + '.' + e.className + ':' + (e.textContent || '').slice(0, 40));
    });
    return o.slice(0, 3);
  };
  window.nho = () => [...document.querySelectorAll('#over button')].filter(e => {
    const r = e.getBoundingClientRect();
    return r.width && (r.height < 36 || r.width < 30);
  }).map(e => e.className + '|' + e.dataset.a + ':' + e.textContent.slice(0, 20)).slice(0, 3);
}

// Chạy trong trang: học hết mọi bài, làm hết mọi đề
function hocHet() {
  const out = [], log = (...a) => out.push(a.join(' '));
  doc = () => Promise.resolve(false); docHet = () => Promise.resolve(false); party = () => {};
  const bam = s => { const b = $(s); if (!b) throw Error('không thấy ' + s); if (b.disabled) throw Error('nút khoá ' + s); b.click(); };
  const ids = [...DSU(), ...NEN.map(g => 'n.' + g.k), ...VLG.map(v => 'v.' + v.k)];
  let buoc = 0;
  for (const id of ids) {
    try {
      moBai(id);
      if (tran().length) log(id, 'màn vào tràn', tran());
      bam('.foot [data-a=toi]');
      let c = 0;
      while (L.i < L.Q.length) {
        if (++c > 160) throw Error('lặp mãi');
        buoc++;
        const q = L.Q[L.i], s = R0.get(q.r), sai = !q.lai && c % 7 === 0;
        if (tran().length) log(q.r, 'tràn ngang', tran());
        if (nho().length) log(q.r, 'nút nhỏ', nho());
        const la = $('#over').textContent.match(/.{0,20}(undefined|null|NaN|\[object).{0,20}/);
        if (la) log(q.r, 'chữ lạ', la[0]);
        if (s.k === 'mc') chon(L.o.findIndex(x => x.d !== sai));
        else if (s.k === 'er') chon(sai ? (s.a + 1) % 3 : s.a);
        else if (['ty', 'rw', 'dic'].includes(s.k)) {
          const i = $('#tl');
          i.value = sai ? 'zzz' : s.k === 'dic' ? s.a : s.a.at(-1);
          i.oninput(); bam('[data-a=kt]');
        } else if (s.k === 'ord') {
          if (sai) bam('.foot [data-a=bo]');
          else {
            for (const w of s.a.split(/\s+/)) { const j = L.o.findIndex((x, j) => x.t === w && !L.xep.includes(j)); bam('#kho [data-k="' + j + '"]'); }
            bam('[data-a=kt]');
          }
        }
        if (['mc', 'er', 'ty', 'rw', 'dic', 'ord'].includes(s.k)) {
          if (!L.cu) throw Error('không chấm');
          if (L.cu.ok === sai) log(q.r, 'chấm nhầm', L.cu.ok);
          if (tran().length) log(q.r, 'phản hồi tràn', tran());
        }
        bam('.foot [data-a=toi]');
      }
      if (!S.done[id]) log(id, 'chưa ghi xong');
      if (tran().length) log(id, 'kết quả tràn', tran());
    } catch (e) { log(id, L && L.Q[L.i] && L.Q[L.i].r, e.message); }
    dongMan();
  }
  for (const d of Object.keys(DE)) for (let v = 0; v < 2; v++) {
    try {
      moDe(d);
      const n = T.Q.length;
      if (n !== (d[0] === 't' ? 15 : 40)) log(d, 'số câu', n);
      if (new Set(T.Q.map(q => q.r)).size !== n) log(d, 'câu trùng');
      for (let i = 0; i < n; i++) {
        const r = T.Q[i].r, s = R0.get(r);
        if (tran().length) log(d, r, 'tràn', tran());
        if (s.k === 'mc') $$('[data-a=tchon]')[T.o[r].findIndex(x => x.d)].click();
        else if (s.k === 'er') $$('[data-a=tchon]')[s.a].click();
        else { const e = $('#tl'); e.value = s.a[0]; e.oninput(); }
        if (i < n - 1) bam('[data-a=ttoi]');
      }
      bam('[data-a=nop]');
      if (S.test[d].m !== 10) log(d, 'điểm', S.test[d].m);
      if (tran().length) log(d, 'kết quả tràn', tran());
    } catch (e) { log(d, e.message); }
    dongMan();
  }
  for (let i = 0; i < 5; i++) S.fav['u1.w' + i] = 1;
  for (const k of Object.keys(DSBO)) {
    try { DSBO[k](); if (!over()) log('bộ', k, 'không mở'); } catch (e) { log('bộ', k, e.message); }
    dongMan();
  }
  return { out: [...new Set(out)], buoc };
}

const TRANG = [['home'], ['bai', 'segBai', ['unit', 'nen', 'vl', 'de']], ['tap', 'segTap', ['nghe', 'tu', 'ng', 'viet']], ['noi', 'segNoi', ['chat', 'vai', 'cau', 'bai']], ['on', 'segOn', ['the', 'sai', 'tim']], ['tra', 'segTra', ['tu', 'cau', 'ng', 'am', 'bqt']]];

(async () => {
  const b = await chromium.launch();
  const chay = async (w, h, viec) => {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('pageerror', e => E(w, e.message.slice(0, 200), (e.stack || '').split('\n')[1]));
    p.on('console', m => m.type() === 'error' && !/ERR_/.test(m.text()) && E(w, m.text().slice(0, 200)));
    await p.goto(DIA_CHI); await p.waitForSelector('html.xong'); await p.evaluate(doTrang); await viec(p); await p.close();
  };
  const xemTrang = (w, h) => chay(w, h, async p => {
    for (const [t, seg, ks] of TRANG) {
      await p.click(`nav [data-k=${t}]`);
      for (const k of ks || ['']) {
        if (k) await p.click(`[data-a=${seg}][data-k=${k}]`);
        const o = await p.evaluate(() => { document.querySelectorAll('main details').forEach(d => { d.open = true; }); return tran(); });
        if (o.length) E(w, t, k, 'tràn', o);
      }
    }
  });
  await Promise.all([
    chay(360, 640, async p => { const r = await p.evaluate(hocHet); r.out.slice(0, 60).forEach(x => E(x)); console.log('Đã bấm', r.buoc, 'bước'); }),
    xemTrang(360, 740), xemTrang(768, 1024), xemTrang(1280, 800)
  ]);
  await b.close();
  console.log(loi ? loi + ' lỗi' : 'Mọi bài, đề và trang chạy ổn');
  process.exit(loi ? 1 : 0);
})();
