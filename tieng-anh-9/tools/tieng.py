#!/usr/bin/env python3
"""Tạo giọng đọc cho app bằng Kokoro-82M (Apache 2.0), giọng Anh - Anh.
  python3 tools/tieng.py <thư mục có kokoro-v1.0.onnx và voices-v1.0.bin>
Câu nào đã có trong kho tạm thì không tạo lại. Kết quả: a/<gói>.mp3 và data/tieng-ml.js {khoá:[gói, vị trí byte, số byte]}"""
import json, os, re, subprocess, sys, pathlib, multiprocessing as mp
G = pathlib.Path(__file__).resolve().parent.parent; M = pathlib.Path(sys.argv[1]); KHO = M / 'kho'; KHO.mkdir(exist_ok=True)
GIONG = ['bf_emma', 'bm_george', 'bf_isabella', 'bm_fable']
# Viết lại tên Việt cho máy đọc gần đúng
DOC = {'Nguyen':'Nwin','Hue':'Hway','Hoa':'Hwah','Nga':'Nah','Thit':'Teet','Tho':'Tuh','Thap':'Tap','Khanh':'Kahn','Khmer':'Kuhmair','Phu':'Foo','Quoc':'Kwok','Quang':'Kwahng','Nha':'Nyah','Duy':'Zwee','Mi':'Mee','Vy':'Vee','Ba':'Bah','Om':'Ohm','Bok':'Bock','Roi':'Roy','Nam':'Nahm','Lan':'Lahn','Lam':'Lahm','Tam':'Tahm','Mang':'Mahng','Trang':'Trahng','Tra':'Trah','Tram':'Trahm','Doong':'Dong','Tien':'Tee-en','Sau':'Sow','Yen':'Yen','pho':'fuh','Pho':'Fuh','ngo':'naw','ao':'ow','dai':'yai','ca':'kah','tai':'tie','tu':'too','Don':'Dun','Hai':'High','Chi':'Chee','Xe':'Seh','banh':'bahn','Giang':'Zahng','Dao':'Dow'}
def nam(a, b, s):  # 1864: eighteen sixty-four, 1960s: nineteen sixties
    if s and b[1] == '0': return a + ' ' + {'2':'twenties','3':'thirties','4':'forties','5':'fifties','6':'sixties','7':'seventies','8':'eighties','9':'nineties'}[b[0]]
    return a + ' ' + b + s
def doc(s):
    s = re.sub(r"\bdon ca tai tu\b", "dun kah tie too", s, flags=re.I); s = re.sub(r"\bao dai\b", "ow yai", s, flags=re.I)
    s = re.sub(r'\b(1[1-9]|20)([1-9]\d)(s?)\b(?![,.]\d)', lambda m: nam(*m.groups()), s)
    s = re.sub(r'\b(\d+):00\b', lambda m: (m[1] if int(m[1]) < 13 else str(int(m[1]) - 12)) + " o'clock", s)
    s = s.replace('UNESCO', 'You-nescoe').replace('a.m.', 'A M').replace('p.m.', 'P M').replace('km²','square kilometres')
    thuong = {'ca','tai','tu','ao','dai','ngo','banh'}
    return re.sub(r"[A-Za-z]+", lambda m: DOC.get(m[0], m[0]) if m[0] not in thuong or m[0] == 'ngo' else m[0], s)
# Sửa ở mức âm vị những chỗ máy đọc sai: tên Việt bị đánh vần, trọng âm khác bài học
SUA = {'ˌɛmˈɛs ':'mˈɪz ', 'ˈeɪtʃwˈeɪ':'hwˈeɪ', 'ˈeɪtʃwˈɑː':'hwˈɑː', 'ˈɛnwˈɪn':'nwˈiən', 'nˈaɪə':'njˈɑː', 'ˈəʊ jˈaɪ':'ˈaʊ jˈaɪ', 'pɒmˈiːləʊ':'pˈɒmələʊ', 'ˈɑːtɪsən':'ˌɑːtɪzˈan', 'dˈaʊntaʊn':'dˌaʊntˈaʊn', 'ɐkˈɒmplɪʃ':'ɐkˈʌmplɪʃ', 'spˈiːsiːz':'spˈiːʃiːz', 'ɐmˈɛnɪtiz':'ɐmˈiːnətiz', 'ɡɹˈasland':'ɡɹˈɑːsland', 'ɡɹˈaslənd':'ɡɹˈɑːslənd'}
# Từ đứng một mình là động từ, máy lại đọc như danh từ
RIENG = {'permit':'pəmˈɪt', 'estimate':'ˈɛstɪmeɪt', 'export':'ɛkspˈɔːt', 'read, read, read':'ɹˈiːd, ɹˈɛd, ɹˈɛd'}
def amvi(c, tk):
    if c in RIENG: return RIENG[c]
    c = re.sub('[ˈˌ]', '', c).replace(' = ', ' ')
    s = doc(c); s = s if s[-1] in '.!?"' else s + '.'
    p = tk.phonemize(s, 'en-gb')
    for a, b in SUA.items(): p = p.replace(a, b)
    # trong app, live và use luôn là động từ
    if re.search(r'\blive\b', c, re.I): p = re.sub(r'(?<!\S)lˈaɪv(?![\wˈː])', 'lˈɪv', p)
    if re.search(r'\buse\b', c, re.I): p = re.sub(r'(?<!\S)jˈuːs(?![\wˈː])', 'jˈuːz', p)
    p = p.replace('nˈəʊbɒdi lˈaɪvz', 'nˈəʊbɒdi lˈɪvz')
    return p
K = None
def khoi():
    global K
    import onnxruntime as rt
    from kokoro_onnx import Kokoro
    o = rt.SessionOptions(); o.intra_op_num_threads = 1; o.inter_op_num_threads = 1
    K = Kokoro.from_session(rt.InferenceSession(str(M / 'kokoro-v1.0.onnx'), o, providers=['CPUExecutionProvider']), str(M / 'voices-v1.0.bin'))
def lam(x):
    import numpy as np
    k, v, c = x; f = KHO / (k + '.mp3')
    if f.exists(): return
    a, sr = K.create(amvi(c, K.tokenizer), is_phonemes=True, voice=GIONG[v], speed=.92 if len(c) < 30 else .95, lang='en-gb')
    i = np.where(np.abs(a) > .008)[0]
    if len(i): a = a[max(0, i[0] - sr // 25):i[-1] + sr // 8]
    a = a / max(.01, np.abs(a).max()) * .82
    t = f.with_suffix('.tmp')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'adelay=40,apad=pad_dur=0.1', '-c:a', 'libmp3lame', '-b:a', '40k', '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', str(t)], input=a.astype('float32').tobytes(), check=True)
    os.replace(t, f)
if __name__ == '__main__':
    P = json.loads(subprocess.run(['node', str(G / 'tools/tieng-ds.js')], capture_output=True, check=True).stdout)
    L = sorted((x for p in P.values() for x in p if not (KHO / (x[0] + '.mp3')).exists()), key=lambda x: -len(x[2])); print('cần tạo', len(L), flush=True)
    if L:
        with mp.Pool(4, khoi) as q:
            for i, _ in enumerate(q.imap_unordered(lam, L), 1):
                if i % 100 == 0: print(i, flush=True)
    idx = {}; (G / 'a').mkdir(exist_ok=True)
    for p, X in P.items():
        b = b''
        for k, v, c in X: d = (KHO / (k + '.mp3')).read_bytes(); idx[k] = [p, len(b), len(d)]; b += d
        f = G / 'a' / (p + '.mp3')
        if not f.exists() or f.read_bytes() != b: f.write_bytes(b)
    import hashlib
    ma = {p: hashlib.sha256((G / 'a' / (p + '.mp3')).read_bytes()).hexdigest()[:8] for p in P}
    (G / 'data/tieng-ml.js').write_text('// Tự sinh bởi tools/tieng.py, đừng sửa tay\nconst TIENG=' + json.dumps(idx, separators=(',', ':')) + ';\nconst MATIENG=' + json.dumps(ma, separators=(',', ':')) + ';\n'); print('xong', len(idx), sum((G / 'a' / (p + '.mp3')).stat().st_size for p in P) // 1000, 'KB')
