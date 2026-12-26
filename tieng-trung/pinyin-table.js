// Bảng pinyin: âm đầu, vần, cách đọc cho người Việt, và 10 âm tiết bổ sung file nghe.
// Khoá âm thanh: '@ma1' = mā; 'v' thay cho ü. Nạp sau audio.js và pinyin.js.
AUDIO['y-them'] = ['dei','den','dia','nou','lo','zhei','chua','cen','ei','eng'].flatMap(b => [1,2,3,4].map(t => '@' + b + t));
for (const [p, c] of Object.entries({'děi':'得','zhèi':'这','cēn':'参','cén':'岑','dèn':'扽','diǎ':'嗲','nòu':'耨','chuā':'欻','ēi':'诶'})) CHR[p] ??= c;

// Nghĩa cho cách đọc không có trong từ vựng của app
const PY_MEAN = {dei3:'phải, cần phải', zhei4:'này, cách nói miệng của zhè', cen1:'trong 参差 cēn cī: so le', cen2:'họ Sầm', dia3:'nũng nịu', ei1:'này, ơi'};

// [âm đầu, tên đọc (khoá âm thanh), cách đọc]
const PY_I = [
  ['Môi', [
    ['b', 'bo1', 'Như p trong "Sa Pa": không bật hơi, không rung cổ như b tiếng Việt.'],
    ['p', 'po1', 'Như b nhưng bật hơi mạnh. Để tay trước miệng phải thấy gió.'],
    ['m', 'mo1', 'Như m tiếng Việt.'],
    ['f', 'fo1', 'Như ph trong "phở".']]],
  ['Đầu lưỡi', [
    ['d', 'de1', 'Như t trong "ta": không bật hơi. Đừng đọc thành đ.'],
    ['t', 'te1', 'Như th trong "tha": bật hơi rõ.'],
    ['n', 'ne1', 'Như n tiếng Việt.'],
    ['l', 'le1', 'Như l tiếng Việt.']]],
  ['Cuống lưỡi', [
    ['g', 'ge1', 'Như c trong "ca": không bật hơi. Đừng đọc thành g tiếng Việt.'],
    ['k', 'ke1', 'Như c trong "ca" nhưng bật hơi mạnh. Chặn hẳn hơi rồi mới bật, đừng đọc thành kh.'],
    ['h', 'he1', 'Nằm giữa h và kh: hơi xát nhẹ ở cuống lưỡi.']]],
  ['Mặt lưỡi', [
    ['j', 'ji1', 'Như ch trong "chi": mặt lưỡi áp vòm, môi kéo ngang, không bật hơi.'],
    ['q', 'qi1', 'Như j nhưng bật hơi mạnh.'],
    ['x', 'xi1', 'Gần x trong "xi", nhưng nâng mặt lưỡi sát vòm, đầu lưỡi hạ xuống, môi như đang cười.']]],
  ['Uốn lưỡi', [
    ['zh', 'zhi1', 'Như tr đọc uốn lưỡi của giọng miền Trung: không bật hơi.'],
    ['ch', 'chi1', 'Như zh nhưng bật hơi mạnh.'],
    ['sh', 'shi1', 'Như s đọc uốn lưỡi trong "sông" của giọng miền Nam.'],
    ['r', 'ri1', 'Giữ lưỡi cong như sh rồi rung cổ. Không rung đầu lưỡi.']]],
  ['Thẳng lưỡi', [
    ['z', 'zi1', 'Đầu lưỡi chạm sau răng, bật ra "ts" gọn, không có hơi.'],
    ['c', 'ci1', 'Như z nhưng bật hơi mạnh. Không bao giờ đọc như c tiếng Việt.'],
    ['s', 'si1', 'Như x trong "xa".']]],
  ['Đứng đầu âm tiết', [
    ['y', 'yi1', 'Là i đứng đầu: ya đọc i-a. Riêng yu, yue, yuan, yun đọc là ü.'],
    ['w', 'wu1', 'Là u đứng đầu: wa đọc u-a, wu đọc là u.'],
    ['', 'a1', 'Âm tiết không có âm đầu, đọc thẳng vào vần.']]]
];

// [vần, khoá âm thanh mẫu, cách đọc]
const PY_F = [
  ['Vần đơn', [
    ['a', 'a1', 'Như a, mở rộng miệng.'],
    ['o', 'o1', 'Tròn môi. Sau b, p, m, f nghe gần như uô: bo đọc p-uô.'],
    ['e', 'e1', 'Nằm giữa ơ và ưa: lưỡi lùi về sau, môi không tròn.'],
    ['i', 'yi1', 'Như i kéo dài. Sau zh, ch, sh, r, z, c, s thì đọc gần như ư.'],
    ['u', 'wu1', 'Như u, môi chúm tròn.'],
    ['ü', 'yu1', 'Lưỡi để như đọc i, môi chúm tròn như đọc u. Giữ nguyên môi đến hết âm.'],
    ['er', 'er2', 'Đọc ơ rồi cuộn đầu lưỡi lên.']]],
  ['Vần kép', [
    ['ai', 'ai1', 'Như ai.'], ['ei', 'ei1', 'Như ây.'], ['ao', 'ao1', 'Như ao.'], ['ou', 'ou1', 'Như âu.'],
    ['ia', 'ya1', 'i lướt nhanh sang a.'], ['ie', 'ye1', 'i lướt sang ê, miệng mở hơn iê.'], ['iao', 'yao1', 'i lướt sang ao.'],
    ['iu', 'you1', 'Viết tắt của i + ou: đọc i-âu liền một hơi.'],
    ['ua', 'wa1', 'Như oa.'], ['uo', 'wo1', 'Như uô.'], ['uai', 'wai1', 'Như oai.'],
    ['ui', 'wei1', 'Viết tắt của u + ei: đọc như uây.'], ['üe', 'yue1', 'ü lướt sang ê, gần như uê.']]],
  ['Vần kết thúc bằng n', [
    ['an', 'an1', 'Như an.'], ['en', 'en1', 'Như ân.'], ['ian', 'yan1', 'Đọc gần như iên, không phải i-an.'], ['in', 'yin1', 'Như in.'],
    ['uan', 'wan1', 'Như oan.'], ['un', 'wen1', 'Viết tắt của u + en: đọc như uân.'], ['üan', 'yuan1', 'ü + an, gần như uyên.'], ['ün', 'yun1', 'ü + n, gần như uyn.']]],
  ['Vần kết thúc bằng ng', [
    ['ang', 'ang1', 'Như ang.'], ['eng', 'eng1', 'Như âng.'], ['ong', 'gong1', 'Như ung nhưng cuối âm không ngậm môi. Mẫu nghe: gōng.'],
    ['iang', 'yang1', 'i lướt sang ang.'], ['ing', 'ying1', 'i kéo xuống cuống lưỡi, đừng đọc thành inh.'], ['iong', 'yong1', 'i lướt sang ung.'],
    ['uang', 'wang1', 'Như oang.'], ['ueng', 'weng1', 'Như uâng. Chỉ có một âm: weng.']]]
];

// Mọi âm tiết của tiếng phổ thông: âm đầu -> các vần viết sau nó
const PY_T = Object.fromEntries(Object.entries({
  b: 'a o ai ei ao an en ang eng i ie iao ian in ing u',
  p: 'a o ai ei ao ou an en ang eng i ie iao ian in ing u',
  m: 'a o e ai ei ao ou an en ang eng i ie iao iu ian in ing u',
  f: 'a o ei ou an en ang eng u',
  d: 'a e ai ei ao ou an en ang eng ong i ia ie iao iu ian ing u uo ui uan un',
  t: 'a e ai ao ou an ang eng ong i ie iao ian ing u uo ui uan un',
  n: 'a e ai ei ao ou an en ang eng ong i ie iao iu ian in iang ing u uo uan v ve',
  l: 'a o e ai ei ao ou an ang eng ong i ia ie iao iu ian in iang ing u uo uan un v ve',
  g: 'a e ai ei ao ou an en ang eng ong u ua uo uai ui uan un uang',
  k: 'a e ai ao ou an en ang eng ong u ua uo uai ui uan un uang',
  h: 'a e ai ei ao ou an en ang eng ong u ua uo uai ui uan un uang',
  j: 'i ia ie iao iu ian in iang ing iong u ue uan un',
  q: 'i ia ie iao iu ian in iang ing iong u ue uan un',
  x: 'i ia ie iao iu ian in iang ing iong u ue uan un',
  zh: 'i a e ai ei ao ou an en ang eng ong u ua uo uai ui uan un uang',
  ch: 'i a e ai ao ou an en ang eng ong u ua uo uai ui uan un uang',
  sh: 'i a e ai ei ao ou an en ang eng u ua uo uai ui uan un uang',
  r: 'i e ao ou an en ang eng ong u uo ui uan un',
  z: 'i a e ai ei ao ou an en ang eng ong u uo ui uan un',
  c: 'i a e ai ao ou an en ang eng ong u uo ui uan un',
  s: 'i a e ai ao ou an en ang eng ong u uo ui uan un',
  y: 'i a o e ao ou an in ang ing ong u ue uan un',
  w: 'u a o ai ei an en ang eng',
  '': 'a o e ai ei ao ou an en ang eng er'
}).map(([k, v]) => [k, v.split(' ')]));

// Các cặp âm người Việt hay nhầm. i: hai âm đầu; f: hai vần; p: cặp viết sẵn
const PY_P = [
  ['Uốn lưỡi hay thẳng lưỡi', [
    {id: 'zh-z', i: ['zh', 'z'], tip: 'zh cong đầu lưỡi lên vòm. z để lưỡi thẳng, chạm sau răng.'},
    {id: 'ch-c', i: ['ch', 'c'], tip: 'Cả hai đều bật hơi. ch cong lưỡi, c để lưỡi thẳng.'},
    {id: 'sh-s', i: ['sh', 's'], tip: 'sh cong lưỡi, nghe trầm. s lưỡi thẳng, nghe sắc hơn.'},
    {id: 'r-l', i: ['r', 'l'], tip: 'r cong lưỡi, không chạm vòm. l chạm đầu lưỡi vào lợi.'}]],
  ['Mặt lưỡi hay uốn lưỡi', [
    {id: 'j-zh', i: ['j', 'zh'], tip: 'j áp mặt lưỡi, môi kéo ngang. zh cong đầu lưỡi.'},
    {id: 'q-ch', i: ['q', 'ch'], tip: 'q áp mặt lưỡi, môi kéo ngang. ch cong đầu lưỡi.'},
    {id: 'x-sh', i: ['x', 'sh'], tip: 'x áp mặt lưỡi, môi như cười. sh cong đầu lưỡi.'}]],
  ['Bật hơi hay không', [
    {id: 'b-p', i: ['b', 'p'], tip: 'p có luồng gió mạnh sau khi mở môi, b thì không.'},
    {id: 'd-t', i: ['d', 't'], tip: 'd như t tiếng Việt, t như th.'},
    {id: 'g-k', i: ['g', 'k'], tip: 'g như c trong "ca", k thêm một luồng hơi mạnh.'},
    {id: 'j-q', i: ['j', 'q'], tip: 'Cùng vị trí lưỡi, q bật hơi mạnh.'},
    {id: 'zh-ch', i: ['zh', 'ch'], tip: 'Cùng cong lưỡi, ch bật hơi mạnh.'},
    {id: 'z-c', i: ['z', 'c'], tip: 'Cùng để lưỡi thẳng, c bật hơi mạnh.'}]],
  ['Kết thúc bằng n hay ng', [
    {id: 'an-ang', f: ['an', 'ang'], tip: 'n: đầu lưỡi chạm lợi. ng: miệng vẫn mở, âm vang ở cuống lưỡi.'},
    {id: 'en-eng', f: ['en', 'eng'], tip: 'en như ân, eng như âng.'},
    {id: 'in-ing', f: ['in', 'ing'], tip: 'in kết ở đầu lưỡi, ing kết ở cuống lưỡi.'}]],
  ['Nguyên âm', [
    {id: 'u-ü', p: [['nu', 'nv'], ['lu', 'lv'], ['wu', 'yu'], ['zhu', 'ju'], ['chu', 'qu'], ['shu', 'xu']], tip: 'Sau j, q, x, y viết u nhưng đọc ü: lưỡi như i, môi tròn.'},
    {id: 'uo-ou', f: ['uo', 'ou'], tip: 'uo đi từ u sang ô, môi mở dần. ou như âu, môi khép dần.'},
    {id: 'ie-üe', p: [['ye', 'yue'], ['jie', 'jue'], ['qie', 'que'], ['xie', 'xue'], ['lie', 'lve'], ['nie', 'nve']], tip: 'üe bắt đầu bằng môi chúm tròn, ie thì môi kéo ngang.'}]]
];
// Âm có thật mà bảng chữ thiếu: [chữ, nghĩa]. Để riêng, không gộp vào CHR, vì ô gõ chọn thanh mặc định theo CHR. Âm nào không có ở cả hai thì bảng pinyin khoá lại
const PY_REAL={"bò":["薄","bạc hà (薄荷)"],"bǒ":["跛","khập khiễng"],"bāi":["掰","bẻ bằng tay"],"biè":["别","khó chịu (别扭)"],"bú":["不","không (trước thanh 4)"],"pǒ":["叵","khó lường (叵测)"],"pǎi":["迫","súng cối (迫击炮)"],"pián":["便","rẻ (便宜)"],"piǎo":["漂","tẩy trắng (漂白)"],"mèn":["闷","ngột ngạt, buồn chán"],"mēng":["蒙","lừa, đoán mò"],"miē":["咩","tiếng cừu kêu"],"miāo":["喵","tiếng mèo kêu"],"mōu":["哞","tiếng bò kêu"],"mǐng":["酩","say mèm (酩酊)"],"mú":["模","dáng vẻ (模样)"],"dǔn":["盹","ngủ gật (打盹)"],"tiè":["帖","mẫu chữ để tập viết (字帖)"],"tiǎo":["挑","thách thức (挑战)"],"tùn":["褪","tuột ra"],"nè":["讷","ít nói (木讷)"],"nāo":["孬","xấu, hèn"],"nǎn":["腩","nạm bò (牛腩)"],"nāng":["囔","lẩm bẩm (嘟囔)"],"niū":["妞","cô bé"],"lá":["旯","xó xỉnh (旮旯)"],"lǎ":["喇","cái loa (喇叭)"],"lēi":["勒","siết chặt"],"lōu":["搂","vơ, gom về"],"lāng":["啷","tiếng loảng xoảng (哐啷)"],"lèng":["愣","ngẩn người"],"lōng":["隆","tối om (黑咕隆咚)"],"liǎo":["了","hiểu rõ (了解)"],"liāo":["撩","vén lên"],"liě":["咧","nhếch miệng"],"lū":["撸","vuốt, tuốt"],"luō":["啰","dài dòng (啰唆)"],"gā":["嘎","tiếng két, cạc"],"gà":["尬","ngượng ngùng (尴尬)"],"gén":["哏","pha trò (逗哏)"],"guò":["过","qua, trải qua"],"hǎ":["哈","khăn hada (哈达)"],"hāo":["薅","nhổ, giật"],"hōu":["齁","quá (mặn, ngọt)"],"hèng":["横","ngang ngược (蛮横)"],"hòng":["哄","làm ồn (起哄)"],"juǎn":["卷","cuộn lại"],"qiǎ":["卡","kẹt, mắc"],"qiē":["切","cắt"],"qiǔ":["糗","mất mặt (出糗)"],"yūn":["晕","chóng mặt"],"zháo":["着","sốt ruột (着急)"],"zhuǎi":["跩","vênh váo"],"chǎ":["衩","quần đùi (裤衩)"],"chěn":["碜","mất mặt (寒碜)"],"chòng":["冲","nồng, gắt"],"chuǎi":["揣","phỏng đoán (揣测)"],"chuài":["踹","đạp"],"shě":["舍","bỏ, nỡ (舍得)"],"shǎi":["色","phai màu (掉色)"],"shóu":["熟","chín (khẩu ngữ)"],"shuí":["谁","ai (cách đọc khác của shéi)"],"shuàn":["涮","nhúng lẩu"],"rāng":["嚷","la ó (嚷嚷)"],"zān":["簪","trâm cài tóc"],"zuān":["钻","khoan, chui"],"zuō":["作","xưởng thủ công (作坊)"],"cēng":["噌","tiếng soạt, vụt"],"cuán":["攒","chen chúc (攒动)"],"cuó":["痤","mụn trứng cá (痤疮)"],"cuǐ":["璀","rực rỡ (璀璨)"],"sào":["扫","cái chổi (扫帚)"],"wǎi":["崴","trẹo chân (崴脚)"],"á":["啊","hả? (hỏi lại)"],"ǎ":["啊","ủa? (ngạc nhiên)"],"à":["啊","à, ừ (hiểu ra)"],"ō":["噢","ồ (hiểu ra)"],"ó":["哦","ủa, vậy à?"],"ē":["婀","thướt tha (婀娜)"],"ě":["恶","buồn nôn (恶心)"],"éi":["诶","ủa? (ngạc nhiên)"],"ěi":["诶","ê (không đồng ý)"],"èi":["诶","ừ (trả lời)"],"èn":["摁","ấn, bấm"],"òu":["怄","hờn dỗi (怄气)"]};
