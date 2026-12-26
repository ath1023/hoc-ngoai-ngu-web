#!/usr/bin/env python3
"""Dựng lại bản web công khai từ kho riêng tư hoc-ngoai-ngu (thư mục nằm cạnh kho này).
  python3 xuat-ban.py      rồi xem git diff, commit, push: GitHub Pages tự cập nhật.
Chỉ lấy bản đã commit. Không bao giờ đưa tien-do.json (tiến độ học cá nhân) ra ngoài."""
import io, json, pathlib, re, shutil, subprocess, tarfile
W = pathlib.Path(__file__).resolve().parent
SRC = W.parent / 'hoc-ngoai-ngu'
BO = {'tien-do.json'}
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
    h = thay(h, '<link rel="icon" href="icon.svg">', '<link rel="icon" href="icon.svg"><link rel="apple-touch-icon" href="icon.png"><meta name="robots" content="noindex">')
    if d == 'tieng-trung':
        h = thay(h, '<button class="dim sm" data-a="reset">Học lại từ đầu</button>', '<button class="btn g" onclick="location.href=\'tien-do.html\'">Chuyển tiến độ sang máy khác</button><button class="dim sm" data-a="reset">Học lại từ đầu</button>')
    else:
        g = P / 'js/tabs.js'; s = g.read_text('utf8'); cu = fnv(s)
        s = thay(s, 'Saved on this device only. Sign in to claude.ai to sync across devices.', 'Saved on this device only. <a href="tien-do.html" style="color:inherit;font-weight:700">Move it to another device</a>')
        g.write_text(s, 'utf8'); h = thay(h, f"['js/tabs.js','{cu}',", f"['js/tabs.js','{fnv(s)}',")
    f.write_text(h, 'utf8')
    x = (W / 'mau-tien-do.html').read_text('utf8')
    (P / 'tien-do.html').write_text(x.replace('{{TEN}}', a['name']).replace('{{MAU}}', a['mau']).replace('{{TEP}}', d).replace('{{KHOA}}', json.dumps(a['khoa'])), 'utf8')
    s = (P / 'sw.js').read_text('utf8'); (P / 'sw.js').write_text(thay(s, '"index.html",', '"index.html", "tien-do.html", "icon.png",'), 'utf8')
    m = json.loads((P / 'manifest.json').read_text('utf8')); m['icons'].append({'src': 'icon.png', 'sizes': '512x512', 'type': 'image/png'})
    (P / 'manifest.json').write_text(json.dumps(m, ensure_ascii=False, indent=1), 'utf8')
    subprocess.run(['sips', '-s', 'format', 'png', str(P / 'icon.svg'), '--out', str(P / 'icon.png')], check=True, capture_output=True)
lo = [str(p) for p in W.rglob('tien-do.json')]
if lo: raise SystemExit(f'DỪNG: còn tiến độ cá nhân {lo}')
print('Xong:', {d: sum(1 for p in (W / d).rglob('*') if p.is_file()) for d in APPS})
