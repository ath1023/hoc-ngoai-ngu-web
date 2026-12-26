/* Bài thêm của từng tuần, chọn theo chủ đề của tuần. Mỗi bài thêm nằm ở đúng một tuần.
   h chủ đề hằng ngày, g ngữ pháp, p mẫu câu, f cách nói nhanh, n cảnh nói thật, l nói dài, vt hội thoại lẻ, c và m công sở (c1 đến c30 đi theo thứ tự) */
const EXTRA=[
/* 1 Talk like a local */ 'h1 h2 h3 h6 h9 h40 g1 g2 g5 g37 p1 p2 f1 f2 n7 n1 l8 l41 l10 l25 vt1 c1 c2 c3',
/* 2 Tell gripping stories */ 'h52 h21 h18 h17 h20 h45 g3 g6 g29 g30 p11 p15 f3 f4 n3 n5 l1 l6 l16 l13 vt2 vt5 c4 c5',
/* 3 Opinions and debate */ 'h47 h53 h13 h46 h44 h54 g7 g8 g33 p3 p4 p5 f5 f6 n11 n2 l33 l38 l3 l46 vt14 c6 c7 c8',
/* 4 Feelings and relationships */ 'h8 h48 h49 h50 h51 h28 h7 g19 g25 g26 g39 p9 p10 f7 f8 n24 n6 l2 l4 l28 l18 vt3 c9 c10 m7',
/* 5 Work and leadership */ 'h55 h56 h57 h58 h59 h61 h62 g9 g31 g28 p6 f9 f10 n18 n19 l42 l44 l9 l14 vt7 vt8 vt11 c11 c12 c13 m2 m3',
/* 6 Academic English and research */ 'h66 h31 h35 h36 h37 g34 g35 g14 g18 p12 f11 f12 n10 n17 l36 l29 l5 l45 vt13 c14 c15 m6',
/* 7 Society and environment */ 'h14 h15 h16 h24 h25 h39 h64 h65 g12 g13 g15 g22 p14 f13 f14 n8 n12 l37 l39 l12 l27 vt15 c16 c17 c18 m5',
/* 8 Technology and the future */ 'h34 h60 h68 h32 h26 g4 g10 g11 p16 f15 f16 n15 n13 l34 l40 l26 l20 vt16 c19 c20 m4',
/* 9 Nuance and subtext */ 'h5 h4 h27 h22 h33 g16 g23 g27 p7 p13 f17 f18 n22 n21 l15 l32 l31 l30 vt4 vt6 c21 c22 c23 m1',
/* 10 Rhetoric and persuasion */ 'h10 h19 h12 h11 h69 h30 g36 g17 g21 p8 f19 f20 n16 n14 l43 l21 l48 l11 vt9 vt12 c24 c25 m8',
/* 11 Literature, art and philosophy */ 'h41 h42 h43 h23 h29 g20 g24 g32 p17 f21 f22 n4 n23 l35 l17 l23 l24 vt18 vt17 c26 c27 c28',
/* 12 Reaching C2 */ 'h70 h67 h63 h38 g38 g40 p18 p19 f23 f24 n9 n20 l47 l7 l19 l22 vt10 c29 c30 m9'].map(s=>s.split(' '));
