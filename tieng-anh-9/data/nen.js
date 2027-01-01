// Ngữ pháp nền lớp 6–9 hay gặp trong đề kiểm tra. Cùng dạng ô "g" của Unit: t tên, x dùng khi nào, b cấu trúc, n lưu ý, mc/ty/rw/er bài tập
const NEN=[
{k:"ht",t:"Hiện tại đơn và hiện tại tiếp diễn",x:"Hiện tại đơn nói thói quen, sự thật. Hiện tại tiếp diễn nói việc đang xảy ra lúc này.",b:[
["Hiện tại đơn","S + V(s/es) · don't / doesn't + V · Do / Does + S + V?",[["The bus *leaves* at six every day.","Xe buýt chạy lúc sáu giờ mỗi ngày."],["She *doesn't eat* meat.","Cô ấy không ăn thịt."]]],
["Hiện tại tiếp diễn","S + am / is / are + V-ing",[["Be quiet! The baby *is sleeping*.","Khẽ thôi! Em bé đang ngủ."],["They *are building* a new bridge this year.","Năm nay người ta đang xây một cây cầu mới."]]],
["Dấu hiệu","Đơn: always, usually, often, every day · Tiếp diễn: now, at the moment, Look!, Listen!",[["Listen! Someone *is singing*.","Nghe kìa! Ai đó đang hát."]]]],
n:"Không dùng thì tiếp diễn với know, like, love, want, need, believe, understand.",
mc:[["My father ___ coffee every morning.",["drinks","is drinking","drink","drank"],"every morning: hiện tại đơn, ngôi thứ ba thêm s."],["Look! It ___ .",["is raining","rains","rained","rain"],"Look!: đang xảy ra."],["Water ___ at 100°C.",["boils","is boiling","boil","boiled"],"Sự thật: hiện tại đơn."],["I ___ what you mean now.",["understand","am understanding","understands","understanding"],"understand không dùng tiếp diễn."],["___ your sister often cook dinner?",["Does","Is","Do","Are"],"often: hiện tại đơn, ngôi thứ ba dùng Does."]],
ty:[["She can't talk now. She ___ (have) a shower.",["is having","'s having"],"now: tiếp diễn."],["Nam ___ (go) to school by bike every day.",["goes"],"every day: hiện tại đơn."],["We ___ (not want) to stay here.",["don't want","do not want"],"want không dùng tiếp diễn."]]},
{k:"qk",t:"Quá khứ đơn và quá khứ tiếp diễn",x:"Quá khứ đơn: việc đã xong. Quá khứ tiếp diễn: việc đang diễn ra tại một lúc trong quá khứ.",b:[
["Quá khứ đơn","S + V-ed / V2 · didn't + V · Did + S + V?",[["We *visited* Tra Vinh last week.","Tuần trước tụi em đi Trà Vinh."],["She *didn't see* me.","Cô ấy không thấy em."]]],
["Quá khứ tiếp diễn","S + was / were + V-ing",[["At eight last night, I *was doing* homework.","Tám giờ tối qua em đang làm bài tập."]]],
["Kết hợp","when + quá khứ đơn · while + quá khứ tiếp diễn",[["I *was cooking* when the phone *rang*.","Em đang nấu ăn thì điện thoại reo."],["*While* we *were walking*, it started to rain.","Khi tụi em đang đi bộ thì trời mưa."]]]],
n:"Việc dài dùng tiếp diễn, việc ngắn xen vào dùng quá khứ đơn.",
mc:[["They ___ dinner when I arrived.",["were having","had had","have","are having"],"Việc đang diễn ra: were having."],["She ___ her leg while she was playing football.",["broke","breaks","was breaking","has broken"],"Việc xen vào: quá khứ đơn."],["What ___ you doing at 9 p.m. yesterday?",["were","did","are","was"],"you + were + V-ing."],["We ___ to Can Tho two days ago.",["went","go","have gone","were going"],"ago: quá khứ đơn."],["I ___ TV last night. I was too tired.",["didn't watch","don't watch","wasn't watch","haven't watched"],"last night: didn't + V."]],
ty:[["He ___ (fall) off his bike yesterday.",["fell"],"fall → fell."],["While I ___ (wait) for the bus, I met Lan.",["was waiting"],"while + was V-ing."],["I ___ (not see) the film last week.",["didn't see","did not see"],"last week: didn't + V."]]},
{k:"hh",t:"Hiện tại hoàn thành",x:"Việc đã xảy ra, không nói rõ lúc nào, hoặc kéo dài từ quá khứ đến nay.",b:[
["Cấu trúc","S + have / has + V3",[["I *have finished* my homework.","Em đã làm xong bài tập."],["She *has lived* here *for* ten years.","Cô ấy sống ở đây mười năm rồi."]]],
["Dấu hiệu","since + mốc · for + khoảng · already, yet, just, ever, never, so far, recently",[["We *have known* each other *since* 2020.","Tụi em biết nhau từ năm 2020."]]],
["Đổi câu","S + last + V2 + … ago → S + haven't + V3 + for … · S + started … ago → have + V3 + for …",[["I last saw him a year ago. → I *haven't seen* him *for a year*.","Lần cuối em gặp anh ấy là một năm trước."]]]],
n:"Có yesterday, last…, …ago, in 2020 thì dùng quá khứ đơn, không dùng hoàn thành.",
mc:[["I ___ this book twice.",["have read","read yesterday","am reading","has read"],"twice, không có mốc quá khứ: hoàn thành."],["They have lived here ___ 2015.",["since","for","in","from"],"since + mốc thời gian."],["She has worked there ___ six months.",["for","since","during","in"],"for + khoảng thời gian."],["Have you finished ___ ?",["yet","already yet","never","since"],"yet ở cuối câu hỏi."],["He ___ to Hue last summer.",["went","has gone","has been","goes"],"last summer: quá khứ đơn."]],
ty:[["We ___ (not meet) him since March.",["haven't met","have not met"],"since: hoàn thành."],["My brother has just ___ (buy) a new phone.",["bought"],"buy → bought."],["How long have you ___ (live) here?",["lived","been living"],"How long + have + S + V3."]],
rw:[["I last ate pho two weeks ago.","I haven't",["eaten pho for two weeks"],"last … ago → haven't + V3 + for."],["She started playing the piano in 2019.","She has",["played the piano since 2019","been playing the piano since 2019"],"started … in → has + V3 + since."],["This is the first time I have seen snow.","I have never",["seen snow before","seen snow"],"first time → have never + V3 (+ before)."]]},
{k:"tl",t:"Tương lai: will, be going to, hiện tại tiếp diễn",x:"will: quyết định ngay, dự đoán, lời hứa. be going to: dự định có sẵn. Hiện tại tiếp diễn: lịch hẹn đã sắp xếp.",b:[
["will","S + will + V",[["I'm thirsty. I*'ll get* some water.","Mình khát. Mình đi lấy nước đây."],["I think it *will be* sunny tomorrow.","Em nghĩ mai trời nắng."]]],
["be going to","S + am / is / are going to + V",[["We*'re going to visit* Grandma this weekend.","Cuối tuần này nhà em định thăm bà."],["Look at those clouds! It*'s going to rain*.","Nhìn mây kìa! Trời sắp mưa."]]],
["Mệnh đề thời gian","when / before / after / until / as soon as + hiện tại đơn",[["I'll call you *when I get* home.","Về tới nhà mình sẽ gọi."]]]],
n:"Sau when, if, before, until… không dùng will.",
mc:[["The phone is ringing. I ___ it.",["will answer","am going to answer","answer","answered"],"Quyết định ngay lúc nói: will."],["Look at the sky! It ___ .",["is going to rain","will rains","rains","rained"],"Có dấu hiệu rõ: be going to."],["I'll wait here until you ___ back.",["come","will come","came","coming"],"until + hiện tại đơn."],["She has bought the paint. She ___ her room.",["is going to paint","paints","painted","will painting"],"Dự định có sẵn: going to."],["I promise I ___ tell anyone.",["won't","don't","am not","didn't"],"Lời hứa: won't."]],
ty:[["As soon as he ___ (arrive), we will eat.",["arrives"],"as soon as + hiện tại đơn."],["People ___ (live) on Mars one day, I think.",["will live"],"Dự đoán với I think: will."]]},
{k:"bd",t:"Câu bị động",x:"Dùng khi muốn nhấn vào vật, việc chịu tác động, hoặc không cần nói ai làm.",b:[
["Cấu trúc chung","S + be (chia theo thì) + V3 (+ by …)",[["Rice *is grown* in the delta.","Lúa được trồng ở đồng bằng."],["This temple *was built* in 1866.","Ngôi miếu này được xây năm 1866."]]],
["Các thì hay gặp","is / are V3 · was / were V3 · is being V3 · has been V3 · will be V3 · can be V3",[["The bridge *will be opened* next month.","Cây cầu sẽ được khánh thành tháng sau."],["The homework *has been finished*.","Bài tập đã được làm xong."]]],
["Cách đổi","Tân ngữ → chủ ngữ; be theo thì câu gốc; V → V3; by + người làm",[["Tom broke the window. → The window *was broken by* Tom.","Tom làm vỡ cửa sổ."]]]],
n:"Bỏ by me, by him, by people, by someone khi không quan trọng.",
mc:[["This cake ___ by my mother yesterday.",["was made","is made","made","has made"],"yesterday: was + V3."],["English ___ all over the world.",["is spoken","speaks","spoke","is speaking"],"Sự thật: is + V3."],["The letters ___ tomorrow.",["will be sent","will send","are sent yesterday","sent"],"tomorrow: will be + V3."],["Many trees ___ in our school since 2022.",["have been planted","were planted","are planted","have planted"],"since: have been + V3."],["Homework must ___ on time.",["be done","do","been done","is done"],"must + be + V3."]],
ty:[["The telephone ___ (invent) in 1876.",["was invented"],"Năm quá khứ: was + V3."],["A new school ___ (build) next year.",["will be built"],"next year: will be built."]],
rw:[["People grow coconuts in Ben Tre.","Coconuts",["are grown in ben tre"],"grow → are grown."],["Someone stole my bike last night.","My bike",["was stolen last night"],"stole → was stolen."],["They will repair the road next week.","The road",["will be repaired next week"],"will repair → will be repaired."],["She has written two letters.","Two letters",["have been written","have been written by her"],"has written → have been written (số nhiều)."]]},
{k:"dk",t:"Câu điều kiện và unless",x:"Loại 1: có thể xảy ra. Loại 2: trái với hiện tại, tưởng tượng.",b:[
["Loại 1","If + hiện tại đơn, S + will / can / should + V",[["If it *rains*, we *will stay* at home.","Nếu trời mưa, tụi em sẽ ở nhà."]]],
["Loại 2","If + quá khứ đơn (were), S + would / could + V",[["If I *were* you, I *would study* harder.","Nếu là bạn, mình sẽ học chăm hơn."]]],
["unless","unless = if … not",[["*Unless* you hurry, you will be late.","Nếu không nhanh lên, bạn sẽ trễ."]]]],
n:"Mệnh đề if không có will / would. Với wish cũng lùi thì: I wish I had a bike.",
mc:[["If you ___ hard, you will pass the test.",["study","will study","studied","would study"],"Loại 1: if + hiện tại đơn."],["If I ___ rich, I would travel the world.",["were","am","will be","be"],"Loại 2: were."],["You'll be late ___ you leave now.",["unless","if","when","because"],"Nếu không đi ngay: unless."],["If she had a car, she ___ to work.",["would drive","will drive","drives","drove"],"Loại 2: would + V."],["What will you do if you ___ the bus?",["miss","will miss","missed","missing"],"Loại 1: if + hiện tại đơn."]],
ty:[["If I ___ (know) his number, I would call him.",["knew"],"Loại 2: know → knew."],["Plants will die if they ___ (not get) water.",["don't get","do not get"],"Loại 1."]],
rw:[["I don't have a phone, so I can't call her.","If I",["had a phone, i could call her","had a phone, i would call her","had a phone i could call her","had a phone, i would be able to call her"],"Trái với hiện tại: loại 2."],["If you don't water the plants, they will die.","Unless",["you water the plants, they will die"],"if … not = unless."],["Work hard or you will fail.","If you don't",["work hard, you will fail"],"Mệnh lệnh + or → If you don't …"]]},
{k:"ss",t:"So sánh",x:"So sánh hai hoặc nhiều người, vật.",b:[
["Bằng","as + adj / adv + as · not as … as",[["Lan is *as tall as* her mother.","Lan cao bằng mẹ."]]],
["Hơn","adj-er + than · more + adj + than",[["This road is *wider than* that one.","Đường này rộng hơn đường kia."],["English is *more interesting than* I thought.","Tiếng Anh thú vị hơn em nghĩ."]]],
["Nhất","the + adj-est · the most + adj",[["It's *the most beautiful* beach in the country.","Đó là bãi biển đẹp nhất nước."]]],
["Bất quy tắc","good → better → best · bad → worse → worst · far → further → furthest · many / much → more → most",[["My cold is *worse* today.","Hôm nay em cảm nặng hơn."]]]],
n:"Không dùng more cùng với -er: sai là more taller.",
mc:[["My bag is ___ than yours.",["heavier","more heavy","heaviest","the heavier"],"heavy → heavier."],["This is ___ film I have ever seen.",["the best","the better","best","the most good"],"Nhất, good → the best."],["He doesn't run as ___ as his brother.",["fast","faster","fastest","more fast"],"as + dạng gốc + as."],["Health is ___ than money.",["more important","importanter","most important","as important"],"Tính từ dài: more."],["The weather today is ___ than yesterday.",["worse","badder","worst","more bad"],"bad → worse."]],
ty:[["Which is the ___ (long) river in Viet Nam?",["longest"],"the + -est."],["She sings ___ (good) than me.",["better"],"well / good → better."]],
rw:[["My house is bigger than Nam's house.","Nam's house is",["smaller than my house","not as big as my house","smaller than mine","not as big as mine"],"bigger ↔ smaller, not as big as."],["I have never read a more interesting book.","This is the most",["interesting book i have ever read","interesting book that i have ever read"],"never … more → the most … ever."]]},
{k:"hd",t:"Câu hỏi đuôi",x:"Hỏi để xác nhận: …, phải không?",b:[
["Cách làm","Câu khẳng định, đuôi phủ định? · Câu phủ định, đuôi khẳng định?",[["You *are* from Vinh Long, *aren't you*?","Bạn ở Vĩnh Long, phải không?"],["She *doesn't* like fish, *does she*?","Cô ấy không thích cá, phải không?"]]],
["Chọn trợ động từ","be → be · V → do/does/did · have V3 → have · will / can → giữ nguyên",[["They *went* home, *didn't they*?","Họ về nhà rồi, phải không?"]]],
["Đặc biệt","I am → aren't I? · Let's → shall we? · never, hardly mang nghĩa phủ định",[["*Let's* go, *shall we*?","Mình đi nhé?"],["He *never* lies, *does he*?","Anh ấy không bao giờ nói dối, phải không?"]]]],
n:"Đuôi câu luôn dùng đại từ: he, she, it, they… không lặp tên người.",
mc:[["It's a lovely day, ___ ?",["isn't it","is it","doesn't it","wasn't it"],"is → isn't it."],["Nam can swim, ___ ?",["can't he","can he","doesn't he","isn't he"],"can → can't he."],["You didn't call me, ___ ?",["did you","didn't you","do you","were you"],"didn't → did you."],["Let's have lunch, ___ ?",["shall we","will we","don't we","do we"],"Let's → shall we."],["She has never been to Hue, ___ ?",["has she","hasn't she","is she","does she"],"never là phủ định → has she."]],
ty:[["Your parents work in Ben Tre, ___ they?",["don't"],"work → don't they."],["Tom will help us, ___ he?",["won't"],"will → won't he."]]},
{k:"mt",t:"Mạo từ a, an, the",x:"a / an: một, nhắc lần đầu. the: đã xác định, duy nhất.",b:[
["a hay an","a + phụ âm · an + nguyên âm (theo ÂM đọc, không theo chữ)",[["*a* university, *a* uniform · *an* hour, *an* umbrella","một trường đại học, một bộ đồng phục · một giờ, một cây dù"]]],
["the","Đã nhắc, duy nhất, so sánh nhất, nhạc cụ, sông biển",[["*The* Mekong is *the* longest river in Southeast Asia.","Sông Mê Kông là sông dài nhất Đông Nam Á."],["She plays *the* guitar.","Cô ấy chơi ghi ta."]]],
["Không mạo từ","Bữa ăn, môn học, thể thao, tên người, tên hầu hết các nước, go to school / bed",[["We have *breakfast* at six.","Nhà em ăn sáng lúc sáu giờ."],["He plays *football*.","Cậu ấy chơi bóng đá."]]]],
n:"Nói chung chung thì không dùng the: I love dogs.",
mc:[["She is ___ honest girl.",["an","a","the","không cần"],"honest đọc /ˈɒnɪst/, h câm: an."],["My brother studies at ___ university in Can Tho.",["a","an","không cần","some"],"university đọc /juː/: a."],["___ Sun rises in the east.",["The","A","An","Không cần"],"Duy nhất: the Sun."],["I go to ___ school by bike.",["không cần","the","a","an"],"go to school: không mạo từ."],["Can you play ___ piano?",["the","a","an","không cần"],"play the + nhạc cụ."]],ty:[["I waited for ___ hour. (a / an)",["an"],"hour: h câm."],["He bought a book and a pen. ___ book is about space. (A / The)",["the"],"Đã nhắc: the."]]},
{k:"gt",t:"Giới từ thời gian, nơi chốn",x:"at, on, in và những cụm hay gặp.",b:[
["Thời gian","at + giờ, night · on + ngày, thứ · in + tháng, năm, mùa, buổi",[["*at* seven, *on* Monday, *in* July, *in* the morning","lúc bảy giờ, vào thứ Hai, vào tháng Bảy, vào buổi sáng"]]],
["Nơi chốn","at + điểm · on + bề mặt, đường · in + bên trong, thành phố, nước",[["*at* the bus stop, *on* the wall, *in* Viet Nam","ở trạm xe buýt, trên tường, ở Việt Nam"]]],
["Đi với tính từ, động từ","good at, interested in, famous for, afraid of, proud of, fond of, bored with, different from, responsible for, depend on, listen to, wait for",[["Vinh Long is *famous for* its fruit.","Vĩnh Long nổi tiếng về trái cây."],["I'm *interested in* music.","Em thích âm nhạc."]]]],
n:"Không dùng giới từ trước last, next, this, every: We met last Monday.",
mc:[["The party is ___ 20 November.",["on","in","at","by"],"Ngày cụ thể: on."],["He is good ___ maths.",["at","in","on","of"],"good at."],["We moved here ___ 2018.",["in","on","at","since"],"Năm: in."],["Are you interested ___ history?",["in","on","at","of"],"interested in."],["Ben Tre is famous ___ coconuts.",["for","of","about","with"],"famous for."]],
ty:[["School starts ___ seven o'clock.",["at"],"Giờ: at."],["My grandmother is afraid ___ snakes.",["of"],"afraid of."],["I'm waiting ___ my friend.",["for"],"wait for."]]},
{k:"kt",t:"Động từ khuyết thiếu",x:"can, could, may, might, must, have to, should: nói khả năng, xin phép, bắt buộc, khuyên.",b:[
["Cấu trúc","S + modal (not) + V nguyên mẫu",[["You *should drink* more water.","Bạn nên uống nhiều nước hơn."],["It *might rain* tonight.","Tối nay có thể mưa."]]],
["Bắt buộc","must / have to: phải · mustn't: cấm · don't have to: không cần",[["You *mustn't* swim here.","Cấm bơi ở đây."],["You *don't have to* come early.","Bạn không cần đến sớm."]]]],
n:"Sau modal không thêm to, không thêm s: She can swims là sai.",
mc:[["You ___ use your phone in the exam. It's not allowed.",["mustn't","don't have to","should","can"],"Cấm: mustn't."],["Tomorrow is Sunday, so I ___ get up early.",["don't have to","mustn't","must","can't"],"Không cần: don't have to."],["You look tired. You ___ go to bed.",["should","mustn't","might not","couldn't"],"Lời khuyên: should."],["Take an umbrella. It ___ rain later.",["might","must to","should to","can't"],"Có khả năng: might."],["When I was five, I ___ swim.",["could","can","may","must"],"Khả năng trong quá khứ: could."]],ty:[["Students ___ to wear uniforms on Mondays. (must / have)",["have"],"have to + V. must không có to."],["She can ___ (speak) two languages.",["speak"],"modal + V nguyên mẫu."]]},
{k:"lt",t:"Lượng từ: some, any, much, many, few, little",x:"Nói về số lượng. Trước hết xem danh từ đếm được hay không.",b:[
["Đếm được","many, a few, few + N số nhiều",[["There are *many* boats on the river.","Trên sông có nhiều thuyền."],["I have *a few* friends here.","Em có vài người bạn ở đây."]]],
["Không đếm được","much, a little, little + N",[["We don't have *much* time.","Tụi em không có nhiều thời gian."]]],
["Cả hai","some (khẳng định, lời mời) · any (phủ định, câu hỏi) · a lot of",[["Would you like *some* tea?","Bạn dùng trà nhé?"],["There isn't *any* milk.","Không có sữa."]]]],
n:"few, little (không có a) nghĩa là rất ít, gần như không đủ.",
mc:[["How ___ water do you drink a day?",["much","many","few","any"],"water không đếm được: much."],["There are ___ apples in the fridge. Help yourself!",["a few","a little","much","little"],"apples đếm được: a few."],["I don't have ___ money left.",["any","some","many","a few"],"Câu phủ định: any."],["Would you like ___ coffee?",["some","any","many","a few"],"Lời mời: some."],["He has ___ friends, so he feels lonely.",["few","a few","little","much"],"Rất ít, nghĩa tiêu cực: few."]],ty:[["How ___ students are there in your class? (much / many)",["many"],"students đếm được."],["Can I have a ___ sugar? (few / little)",["little"],"sugar không đếm được."]]},
{k:"ln",t:"Từ nối: and, but, so, because, however, therefore",x:"Nối ý trong câu và giữa hai câu. Rất cần khi viết đoạn văn.",b:[
["Nối trong câu","and, but, or, so · because, although, when",[["It was late, *so* we went home.","Trời đã khuya nên tụi em về nhà."]]],
["Nối hai câu","However, … · Therefore, … · Moreover, … · For example, …",[["The phone is good. *However*, it is expensive.","Điện thoại tốt. Tuy nhiên, nó đắt."],["He was ill. *Therefore*, he stayed at home.","Anh ấy bệnh. Vì vậy anh ấy ở nhà."]]]],
n:"However, Therefore, Moreover đứng đầu câu thì có dấu phẩy ngay sau.",
mc:[["She was tired. ___, she finished her homework.",["However","Therefore","Because","So that"],"Trái ngược: However."],["It rained heavily. ___, the match was cancelled.",["Therefore","However","Although","But"],"Kết quả: Therefore."],["I like tea, ___ my sister likes coffee.",["but","so","because","or"],"Đối lập: but."],["Hurry up, ___ we'll miss the bus.",["or","so","but","and then"],"Nếu không thì: or."],["The app is free. ___, it is easy to use.",["Moreover","However","Because","Or"],"Thêm ý: Moreover."]],ty:[["He didn't study, ___ he failed. (so / because)",["so"],"Kết quả: so."],["We stayed inside ___ it was cold. (so / because)",["because"],"Lí do: because."]]},
{k:"vg",t:"V-ing hay to V",x:"Một số động từ đi với V-ing, một số đi với to V.",b:[
["Đi với V-ing","enjoy, finish, avoid, mind, suggest, keep, practise, can't help, look forward to",[["I *enjoy reading*.","Em thích đọc sách."],["I *look forward to seeing* you.","Mình mong gặp bạn."]]],
["Đi với to V","want, decide, hope, plan, agree, promise, learn, refuse, would like",[["She *decided to stay*.","Cô ấy quyết định ở lại."]]],
["Đi với O + V","make, let + O + V · ask, tell, want, allow + O + to V · see, hear + O + V / V-ing",[["My mum *lets me use* her phone.","Mẹ cho em dùng điện thoại."],["He *asked me to wait*.","Anh ấy bảo em đợi."]]]],
n:"Sau giới từ luôn là V-ing: good at drawing, before going.",
mc:[["Would you mind ___ the window?",["opening","to open","open","opened"],"mind + V-ing."],["They promised ___ us.",["to help","helping","help","helped"],"promise + to V."],["My parents don't let me ___ late.",["stay up","to stay up","staying up","stayed up"],"let + O + V."],["She is good at ___ .",["cooking","cook","to cook","cooks"],"Sau giới từ at: V-ing."],["The teacher told us ___ noise.",["not to make","to not making","don't make","not making"],"tell + O + not to V."]],ty:[["I'm looking forward to ___ (meet) you.",["meeting"],"look forward to + V-ing."],["We hope ___ (win) the game.",["to win"],"hope + to V."],["The film made me ___ (cry).",["cry"],"make + O + V."]]},
{k:"tt",t:"Câu tường thuật: mệnh lệnh và câu hỏi Wh-",x:"Kể lại lời yêu cầu, lời khuyên, câu hỏi có từ để hỏi.",b:[
["Mệnh lệnh, yêu cầu","told / asked + O + (not) to V",[["“Open your books.” → She *told us to open* our books.","Cô bảo tụi em mở sách."],["“Don't run!” → He *told me not to run*.","Thầy bảo em đừng chạy."]]],
["Câu hỏi Wh-","asked + O + Wh- + S + V (lùi thì)",[["“Where do you live?” → He asked me *where I lived*.","Anh ấy hỏi em sống ở đâu."]]]],
n:"Trong câu hỏi tường thuật không đảo ngữ, không dùng do / does / did.",
mc:[["She asked me where ___ .",["I lived","did I live","do I live","I live was"],"Trật tự câu kể, lùi thì."],["The doctor told him ___ smoking.",["to stop","stop","stopping","stopped"],"tell + O + to V."],["He asked what time ___ .",["it was","was it","is it","it is being"],"Không đảo ngữ."],["Mum told me ___ late.",["not to be","don't be","to not be being","not be"],"Phủ định: not to V."],["They asked Lan what she ___ that weekend.",["was doing","is doing","does do","did she do"],"Lùi thì: is → was."]],ty:[["“Why are you late?” → She asked me why I ___ late.",["was"],"are → was."],["“Please sit down.” → He asked us to ___ down.",["sit"],"ask + O + to V."]],
rw:[["“Where do you live?” he asked me.","He asked me",["where i lived"],"Lùi thì, không đảo."],["“Don't touch the wires,” said the electrician.","The electrician told us",["not to touch the wires"],"Don't → not to V."]]},
{k:"hc",t:"Chủ ngữ và động từ hợp nhau",x:"Chủ ngữ số ít thì động từ số ít. Đề hay bẫy ở chủ ngữ dài.",b:[
["Số ít","everyone, someone, nobody, each, every + N, V-ing, môn học, khoảng tiền / thời gian",[["*Everyone is* ready.","Mọi người đã sẵn sàng."],["*Swimming is* good for you.","Bơi lội tốt cho bạn."]]],
["Nhìn chủ ngữ chính","N1 + of / with / together with + N2 → chia theo N1",[["The *box* of toys *is* heavy.","Thùng đồ chơi nặng."]]],
["neither … nor, either … or, not only … but also","Chia theo chủ ngữ gần động từ",[["Neither Nam nor *his friends are* here.","Cả Nam lẫn bạn cậu ấy đều không ở đây."]]]],
n:"the number of + N số nhiều → động từ số ít. a number of + N số nhiều → động từ số nhiều.",
mc:[["Everybody ___ to win.",["wants","want","are wanting","wanting"],"everybody: số ít."],["The number of tourists ___ increasing.",["is","are","were","be"],"The number of: số ít."],["The books on the table ___ mine.",["are","is","was","be"],"Chủ ngữ chính là books."],["Two hours ___ enough for the test.",["is","are","were","have"],"Khoảng thời gian: số ít."],["Learning languages ___ fun.",["is","are","were","be"],"V-ing làm chủ ngữ: số ít."]],ty:[["My brother, together with his friends, ___ (play) football every Sunday.",["plays"],"Chia theo my brother."],["Each student ___ (have) a locker.",["has"],"Each + N: số ít."]]},
{k:"pa",t:"Phát âm đuôi -s, -ed và trọng âm",x:"Dạng câu đầu đề kiểm tra. Nhìn âm cuối, không nhìn chữ cuối.",b:[
["Đuôi -s / -es","/s/ sau âm vô thanh /p t k f θ/ · /ɪz/ sau /s z ʃ tʃ dʒ/ · /z/ sau các âm còn lại",[["*stops* /s/ · *watches* /ɪz/ · *plays* /z/","dừng · xem · chơi"]]],
["Đuôi -ed","/ɪd/ sau /t, d/ · /t/ sau âm vô thanh · /d/ sau các âm còn lại",[["*wanted* /ɪd/ · *washed* /t/ · *played* /d/","muốn · rửa · chơi"]]],
["Trọng âm từ hai âm tiết","Danh từ, tính từ thường nhấn âm 1 · Động từ thường nhấn âm 2",[["*ˈtable*, *ˈhappy* · *reˈlax*, *deˈcide*","cái bàn, vui · thư giãn, quyết định"]]],
["Đuôi quen","Nhấn ngay trước -ion, -ic, -ity, -ial, -ian, -ious",[["*eduˈcation*, *fanˈtastic*, *aˈbility*","giáo dục, tuyệt vời, khả năng"]]]],
n:"Ngoại lệ -ed đọc /ɪd/ dù không theo quy tắc: naked, wicked, beloved, learned (tính từ).",
mc:[["Từ nào có đuôi -ed đọc khác ba từ còn lại?",["needed","looked","stopped","laughed"],"needed /ɪd/, ba từ còn lại /t/."],["Từ nào có đuôi -s đọc khác ba từ còn lại?",["books","pens","rooms","tables"],"books /s/, ba từ còn lại /z/."],["Từ nào có đuôi -ed đọc là /t/?",["watched","played","visited","cleaned"],"watch kết thúc bằng /tʃ/ vô thanh: /t/."],["Từ nào có trọng âm KHÁC ba từ còn lại?",["decide","happy","table","village"],"decide nhấn âm 2."],["Từ nào có đuôi -es đọc là /ɪz/?",["washes","goes","takes","plays"],"Sau /ʃ/: /ɪz/."],["Từ nào có trọng âm KHÁC ba từ còn lại?",["tradition","beautiful","difficult","hospital"],"traˈdition nhấn âm 2."]],ty:[]},
{k:"dg",t:"Viết lại câu: các mẫu hay gặp",x:"Tổng hợp mẫu viết lại câu lớp 9. Học theo cặp.",b:[
["too / enough / so … that","too + adj + to V ↔ not + adj + enough + to V ↔ so + adj + that + S + can't",[["He is *too young to drive*. ↔ He isn't *old enough to drive*.","Cậu ấy còn quá nhỏ để lái xe."]]],
["It takes","It takes + O + thời gian + to V ↔ S + spend + thời gian + V-ing",[["*It takes* me ten minutes *to walk* to school. ↔ I *spend* ten minutes *walking* to school.","Em đi bộ tới trường mất mười phút."]]],
["used to","used to + V: đã từng, nay không còn",[["He *used to smoke*. = He doesn't smoke any more.","Anh ấy từng hút thuốc."]]],
["would rather / prefer","would rather + V + than + V ↔ prefer + V-ing + to + V-ing",[["I *would rather walk than drive*. ↔ I *prefer walking to driving*.","Em thích đi bộ hơn lái xe."]]]],
n:"Viết xong, kiểm tra lại: thì, số ít hay số nhiều, và nghĩa có giữ nguyên không.",
mc:[["This coffee is ___ hot to drink.",["too","enough","so","such"],"too + adj + to V."],["She is not tall ___ to reach the shelf.",["enough","too","so","very"],"adj + enough + to V."],["It took us two hours ___ the work.",["to finish","finishing","finish","finished"],"It takes + O + time + to V."],["I prefer swimming ___ running.",["to","than","from","with"],"prefer V-ing to V-ing."],["My father ___ live in a village.",["used to","use to","is used to","uses to"],"Đã từng: used to + V."]],ty:[["He spends two hours ___ (play) chess every day.",["playing"],"spend + time + V-ing."],["I would rather ___ (stay) at home than go out.",["stay"],"would rather + V."]],
rw:[["The box is so heavy that I can't lift it.","The box is too",["heavy for me to lift","heavy to lift"],"so … that … can't → too … to V. Bỏ it ở cuối."],["It takes me an hour to do my homework.","I spend",["an hour doing my homework"],"It takes → spend + V-ing."],["He doesn't play the guitar any more.","He used",["to play the guitar"],"not … any more → used to."],["I prefer reading books to watching TV.","I would rather",["read books than watch tv"],"prefer V-ing to V-ing → would rather V than V."]]}
];
// Động từ bất quy tắc: [V1, V2, V3, nghĩa]
const BQT=`be|was/were|been|thì, là, ở
become|became|become|trở thành
begin|began|begun|bắt đầu
blow|blew|blown|thổi
break|broke|broken|làm vỡ
bring|brought|brought|mang đến
build|built|built|xây
burn|burnt/burned|burnt/burned|đốt, cháy
buy|bought|bought|mua
catch|caught|caught|bắt, đón (xe)
choose|chose|chosen|chọn
come|came|come|đến
cost|cost|cost|có giá
cut|cut|cut|cắt
do|did|done|làm
draw|drew|drawn|vẽ
dream|dreamt/dreamed|dreamt/dreamed|mơ
drink|drank|drunk|uống
drive|drove|driven|lái xe
eat|ate|eaten|ăn
fall|fell|fallen|ngã, rơi
feed|fed|fed|cho ăn
feel|felt|felt|cảm thấy
fight|fought|fought|chiến đấu
find|found|found|tìm thấy
fly|flew|flown|bay
forget|forgot|forgotten|quên
get|got|got|nhận được, trở nên
give|gave|given|cho
go|went|gone|đi
grow|grew|grown|trồng, lớn lên
have|had|had|có
hear|heard|heard|nghe
hide|hid|hidden|trốn, giấu
hit|hit|hit|đánh, va
hold|held|held|cầm, tổ chức
hurt|hurt|hurt|làm đau
keep|kept|kept|giữ
know|knew|known|biết
lead|led|led|dẫn dắt
learn|learnt/learned|learnt/learned|học
leave|left|left|rời đi
lend|lent|lent|cho mượn
let|let|let|để, cho phép
lose|lost|lost|mất, thua
make|made|made|làm ra
mean|meant|meant|có nghĩa là
meet|met|met|gặp
pay|paid|paid|trả tiền
put|put|put|đặt, để
read|read|read|đọc (V2, V3 đọc là /red/)
ride|rode|ridden|cưỡi, đi (xe đạp)
ring|rang|rung|reo
rise|rose|risen|mọc, tăng lên
run|ran|run|chạy
say|said|said|nói
see|saw|seen|thấy
sell|sold|sold|bán
send|sent|sent|gửi
set|set|set|đặt, thiết lập
show|showed|shown|cho xem
shut|shut|shut|đóng
sing|sang|sung|hát
sit|sat|sat|ngồi
sleep|slept|slept|ngủ
speak|spoke|spoken|nói
spend|spent|spent|tiêu, dành
stand|stood|stood|đứng
steal|stole|stolen|ăn cắp
swim|swam|swum|bơi
take|took|taken|lấy, đưa
teach|taught|taught|dạy
tell|told|told|kể, bảo
think|thought|thought|nghĩ
throw|threw|thrown|ném
understand|understood|understood|hiểu
wake|woke|woken|thức dậy
wear|wore|worn|mặc, đội
win|won|won|thắng
write|wrote|written|viết`.split('\n').map(l=>l.split('|'));
if(typeof module!=='undefined')module.exports={NEN,BQT};
