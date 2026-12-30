#!/usr/bin/env python3
"""Dựng lại bản web công khai từ kho riêng tư hoc-ngoai-ngu (thư mục nằm cạnh kho này).
  python3 xuat-ban.py      rồi xem git diff, commit, push: GitHub Pages tự cập nhật.
Chỉ lấy bản đã commit. Không bao giờ đưa tien-do.json (tiến độ học cá nhân) ra ngoài."""
import hashlib, io, json, pathlib, re, shutil, subprocess, tarfile
W = pathlib.Path(__file__).resolve().parent
SRC = W.parent / 'hoc-ngoai-ngu'
BO = {'tien-do.json'}
# App sửa thẳng trong kho này, không lấy từ kho nguồn nữa (bố cục mới: docs/bo-cuc-tieng-anh.md). Xuất lại là mất bố cục mới.
GIU = {'tieng-anh'}
APPS = {'tieng-anh': dict(name='Speak English B2–C2', short='Tiếng Anh', mota='Tiếng Anh từ B2 lên C2', mau='#ffe68c', khoa=['noi-tieng-anh', 'noi-tieng-anh-fav', 'noi-tieng-anh-own']),
        'tieng-trung': dict(name='Nói tiếng Trung HSK 1-4', short='Tiếng Trung', mota='Mỗi ngày một bài, HSK 1 đến 4', mau='#ffc0cd', khoa=['hsk-noi-v1'])}

def thay(s, a, b):
    if s.count(a) != 1: raise SystemExit(f'Không tìm thấy đúng một chỗ: {a[:70]!r} (có {s.count(a)})')
    return s.replace(a, b)
def fnv(s):   # giống hàm hash trong tieng-anh/index.html, tính theo đơn vị UTF-16
    h, b, n = 2166136261, s.encode('utf-16-le'), ''
    for i in range(0, len(b), 2): h = ((h ^ (b[i] | b[i+1] << 8)) * 16777619) & 0xffffffff
    while h: h, r = divmod(h, 36); n = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + n
    return n

for d, a in APPS.items():
    if d in GIU:
        print(f'Bỏ qua {d}: app này sửa thẳng trong kho web.')
        continue
    P = W / d
    if P.exists(): shutil.rmtree(P)
    tar = subprocess.run(['git', '-C', str(SRC), 'archive', 'HEAD', d], check=True, capture_output=True).stdout
    with tarfile.open(fileobj=io.BytesIO(tar)) as t:
        for m in t.getmembers():
            r = pathlib.PurePosixPath(m.name).relative_to(d) if m.name != d else None
            if m.isfile() and r.name not in BO and r.parts[0] != 'tools': t.extract(m, W, filter='data')
    f = P / 'index.html'; h = f.read_text('utf8')
    h, n = re.subn(r'<script>/\* Bản chạy ngoài Claude:.*?\ntry\{.*?\}catch\(e\)\{\}\n(.*?)</script>\n', lambda m: f'<script>{m[1]}</script>\n' if m[1].strip() else '', h, flags=re.S)
    if n != 1: raise SystemExit(d + ': không thấy đoạn "Bản chạy ngoài Claude"')
    h = thay(h, '<link rel="icon" href="icon.svg">', '<link rel="icon" href="icon.svg"><link rel="apple-touch-icon" href="icon.png"><meta name="robots" content="noindex"><script src="sao-luu.js"></script>')
    if d == 'tieng-trung':
        h = thay(h, '<button class="dim sm" data-a="reset">Học lại từ đầu</button>', '<div class="tip" id="sl-tieng" hidden></div><div class="tip"><b>Giữ tiến độ học</b><p class="dim sm" id="sl-moc" style="margin:0"></p><button class="btn g" onclick="SL.nut()">Lưu file tiến độ</button><button class="btn g" onclick="location.href=\'tien-do.html\'">Chuyển tiến độ sang máy khác</button></div><button class="dim sm" data-a="reset">Học lại từ đầu</button>')
    else:
        g = P / 'js/tabs.js'; s = g.read_text('utf8'); cu = fnv(s)
        s = thay(s, 'Saved on this device only. Sign in to claude.ai to sync across devices.', 'Saved on this device only. <span id="sl-moc"></span> <a href="tien-do.html" style="color:inherit;font-weight:700">Move it to another device</a><button class="sv" style="margin-top:8px;min-height:44px" onclick="SL.nut()">Save a backup file</button>')
        g.write_text(s, 'utf8'); h = thay(h, f"['js/tabs.js','{cu}',", f"['js/tabs.js','{fnv(s)}',")
    f.write_text(h, 'utf8')
    x = (W / 'mau-tien-do.html').read_text('utf8')
    (P / 'tien-do.html').write_text(x.replace('{{TEN}}', a['name']).replace('{{MAU}}', a['mau']).replace('{{TEP}}', d).replace('{{KHOA}}', json.dumps(a['khoa'])), 'utf8')
    x = (W / 'mau-sao-luu.js').read_text('utf8')
    (P / 'sao-luu.js').write_text(x.replace('{{TEP}}', d).replace('{{KHOA}}', json.dumps(a['khoa'])), 'utf8')
    s = thay((P / 'sw.js').read_text('utf8'), '"index.html",', '"index.html", "tien-do.html", "icon.png", "sao-luu.js",')
    if d == 'tieng-trung':   # tiếng tải hết về máy: danh sách [số byte, mã], và sw.js tìm trong kho đó trước khi ra mạng
        ds = {f.stem: [f.stat().st_size, hashlib.sha256(f.read_bytes()).hexdigest()[:10]] for f in sorted((P / 'audio').glob('*.mp3'))}
        (P / 'tieng.json').write_text(json.dumps(ds, separators=(',', ':')), 'utf8')
        s = thay(s, '"index.html",', '"index.html", "tieng.json",')
        s = thay(s, "||!(font||u.origin===location.origin))return;", "||!(font||u.origin===location.origin)||u.pathname.endsWith('.mp3')&&u.search)return;")
        s = thay(s, "if(h)return h}\n  try{", "if(h)return h}\n  if(u.pathname.endsWith('.mp3')){const h=await caches.match(q,{cacheName:'tieng-trung-tieng',ignoreSearch:true});if(h)return h}\n  try{")
    (P / 'sw.js').write_text(s, 'utf8')
    m = json.loads((P / 'manifest.json').read_text('utf8')); m['icons'].append({'src': 'icon.png', 'sizes': '512x512', 'type': 'image/png'})
    (P / 'manifest.json').write_text(json.dumps(m, ensure_ascii=False, indent=1), 'utf8')
    if shutil.which('sips'): subprocess.run(['sips', '-s', 'format', 'png', str(P / 'icon.svg'), '--out', str(P / 'icon.png')], check=True, capture_output=True)
    else:   # chỉ máy Mac có sips; máy khác dùng lại icon.png đã commit, miễn là icon.svg không đổi
        cu = lambda ten: subprocess.run(['git', '-C', str(W), 'show', f'HEAD:{d}/{ten}'], check=True, capture_output=True).stdout
        if cu('icon.svg') != (P / 'icon.svg').read_bytes(): raise SystemExit(d + ': icon.svg đã đổi, cần chạy trên máy Mac để vẽ lại icon.png')
        (P / 'icon.png').write_bytes(cu('icon.png'))
lo = [str(p) for p in W.rglob('tien-do.json')]
if lo: raise SystemExit(f'DỪNG: còn tiến độ cá nhân {lo}')
print('Xong:', {d: sum(1 for p in (W / d).rglob('*') if p.is_file()) for d in APPS})
