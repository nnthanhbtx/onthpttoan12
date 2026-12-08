import { Question } from '../types';

export const QUESTIONS_DE17: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ tọa độ $(Oxyz)$, cho ba điểm không thẳng hàng $A(-12; 10; -2)$, $B(-4; 6; 9)$ và $E(6; -6; 4)$. Để tứ giác $ABEF$ là hình bình hành thì toạ độ điểm $F$ là',
    options: [
      { key: 'A', text: '$(-14; 10; -15)$.' },
      { key: 'B', text: '$(-10; 10; 11)$.' },
      { key: 'C', text: '$(-22; 22; 3)$.' },
      { key: 'D', text: '$(-2; -2; -7)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Để tứ giác $ABEF$ là hình bình hành thì $\\overrightarrow{AB} = \\overrightarrow{FE}$.\n' +
      'Ta có $\\overrightarrow{AB} = (8; -4; 11)$ và $\\overrightarrow{FE} = (6 - x_F; -6 - y_F; 4 - z_F)$.\n' +
      'Suy ra $\\begin{cases} 6 - x_F = 8 \\\\ -6 - y_F = -4 \\\\ 4 - z_F = 11 \\end{cases} \\Leftrightarrow \\begin{cases} x_F = -2 \\\\ y_F = -2 \\\\ z_F = -7 \\end{cases} \\Rightarrow F(-2; -2; -7)$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Đồ thị có hình vẽ dưới đây là của hàm số nào?',
    diagramType: 'DE17_GRAPH_P1_Q2',
    options: [
      { key: 'A', text: '$y = \\dfrac{-x+2}{x+1}$.' },
      { key: 'B', text: '$y = \\dfrac{-x}{x+1}$.' },
      { key: 'C', text: '$y = \\dfrac{-x+1}{x+1}$.' },
      { key: 'D', text: '$y = \\dfrac{-2x+1}{2x+1}$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Từ đồ thị ta thấy:\n' +
      '• Đường tiệm cận đứng là $x = -1$ và tiệm cận ngang là $y = -1$.\n' +
      '• Đồ thị đi qua các điểm $(0; 1)$, $(1; 0)$ và $(-3; -2)$.\n' +
      'Thay $x = 1$ vào các phương án, chỉ có hàm số $y = \\dfrac{-x+1}{x+1}$ cho $y(1) = 0$ và $y(0) = 1$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Tập nghiệm của bất phương trình $\\log_{0,5}(x - 1) > 1$ là',
    options: [
      { key: 'A', text: '$\\left(-\\infty; \\dfrac{3}{2}\\right)$.' },
      { key: 'B', text: '$\\left[1; \\dfrac{3}{2}\\right)$.' },
      { key: 'C', text: '$\\left(1; \\dfrac{3}{2}\\right)$.' },
      { key: 'D', text: '$\\left(\\dfrac{3}{2}; +\\infty\\right)$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Điều kiện: $x - 1 > 0 \\Leftrightarrow x > 1$.\n' +
      'Vì cơ số $0 < 0,5 < 1$ nên $\\log_{0,5}(x - 1) > 1 \\Leftrightarrow 0 < x - 1 < 0,5^1 = \\dfrac{1}{2} \\Leftrightarrow 1 < x < \\dfrac{3}{2}$.\n' +
      'Vậy tập nghiệm của bất phương trình là $S = \\left(1; \\dfrac{3}{2}\\right)$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ có đồ thị như hình.\nHàm số đã cho đạt giá trị nhỏ nhất trên đoạn $[-1; 1]$ tại',
    diagramType: 'DE17_GRAPH_P1_Q4',
    options: [
      { key: 'A', text: '$x = -1$.' },
      { key: 'B', text: '$x = 0$.' },
      { key: 'C', text: '$x = -4$.' },
      { key: 'D', text: '$x = 1$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Quan sát đồ thị trên đoạn $[-1; 1]$, điểm thấp nhất của đồ thị có tọa độ $(-1; -4)$.\n' +
      'Do đó hàm số đạt giá trị nhỏ nhất bằng $-4$ trên đoạn $[-1; 1]$ tại $x = -1$.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hình chóp $S.ABCD$ có $SA \\perp (ABC)$, $SA = \\dfrac{3a}{2}$, đáy $ABC$ là tam giác đều cạnh $a$. Tính số đo của góc nhị diện $[S, BC, A]$.',
    options: [
      { key: 'A', text: '$30^\\circ$.' },
      { key: 'B', text: '$90^\\circ$.' },
      { key: 'C', text: '$120^\\circ$.' },
      { key: 'D', text: '$60^\\circ$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Gọi $M$ là trung điểm của $BC$. Vì $\\triangle ABC$ đều cạnh $a$ nên $AM \\perp BC$ và $AM = \\dfrac{a\\sqrt{3}}{2}$.\n' +
      'Vì $SA \\perp (ABC) \\Rightarrow SA \\perp BC$, kết hợp với $AM \\perp BC \\Rightarrow BC \\perp (SAM) \\Rightarrow BC \\perp SM$.\n' +
      'Do đó góc phẳng nhị diện $[S, BC, A]$ là góc $\\widehat{SMA}$.\n' +
      'Trong tam giác vuông $SAM$ tại $A$: $\\tan\\widehat{SMA} = \\dfrac{SA}{AM} = \\dfrac{\\dfrac{3a}{2}}{\\dfrac{a\\sqrt{3}}{2}} = \\sqrt{3} \\Rightarrow \\widehat{SMA} = 60^\\circ$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ có bảng biến thiên như hình bên dưới.\nĐồ thị hàm số $y = f(x)$ có tổng số bao nhiêu đường tiệm cận đứng và ngang?',
    diagramType: 'DE17_BBT_P1_Q6',
    options: [
      { key: 'A', text: '$2$.' },
      { key: 'B', text: '$0$.' },
      { key: 'C', text: '$1$.' },
      { key: 'D', text: '$3$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dựa vào bảng biến thiên:\n' +
      '• $\\lim_{x \\to -\\infty} f(x) = -1$ và $\\lim_{x \\to +\\infty} f(x) = -\\infty \\Rightarrow$ đồ thị có $1$ tiệm cận ngang là $y = -1$.\n' +
      '• $\\lim_{x \\to 1^-} f(x) = +\\infty$ và $\\lim_{x \\to 1^+} f(x) = -\\infty \\Rightarrow$ đồ thị có $1$ tiệm cận đứng là $x = 1$.\n' +
      'Vậy đồ thị hàm số có tổng cộng $2$ đường tiệm cận.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Hai khẩu pháo cao xạ cùng bắn độc lập với nhau vào một mục tiêu. Xác suất bắn trúng mục tiêu của hai khẩu pháo cao xạ lần lượt là $\\dfrac{1}{4}$ và $\\dfrac{1}{3}$. Xác suất để mục tiêu bị trúng đạn là',
    options: [
      { key: 'A', text: '$\\dfrac{1}{2}$.' },
      { key: 'B', text: '$\\dfrac{7}{12}$.' },
      { key: 'C', text: '$\\dfrac{5}{12}$.' },
      { key: 'D', text: '$\\dfrac{1}{4}$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Xác suất cả hai khẩu pháo đều bắn trượt mục tiêu là:\n' +
      '$P(\\text{trượt}) = \\left(1 - \\dfrac{1}{4}\\right)\\left(1 - \\dfrac{1}{3}\\right) = \\dfrac{3}{4} \\cdot \\dfrac{2}{3} = \\dfrac{1}{2}$.\n' +
      'Vậy xác suất để mục tiêu bị trúng đạn (ít nhất một khẩu bắn trúng) là $P = 1 - \\dfrac{1}{2} = \\dfrac{1}{2}$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Khảo sát thu nhập theo tháng của người lao động ở một công ty thu được mẫu số ghép nhóm như bảng sau:\nTính mức thu nhập trung bình của người lao động ở công ty trên (đơn vị: triệu đồng)',
    diagramType: 'DE17_TABLE_P1_Q8',
    options: [
      { key: 'A', text: '$10,5$.' },
      { key: 'B', text: '$11,75$.' },
      { key: 'C', text: '$12,5$.' },
      { key: 'D', text: '$11$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Giá trị đại diện của các nhóm lần lượt là: $6,5$; $9,5$; $12,5$; $15,5$; $18,5$.\n' +
      'Tổng số người lao động là $n = 30 + 55 + 45 + 30 + 20 = 180$.\n' +
      'Mức thu nhập trung bình là:\n' +
      '$\\bar{x} = \\dfrac{30 \\cdot 6,5 + 55 \\cdot 9,5 + 45 \\cdot 12,5 + 30 \\cdot 15,5 + 20 \\cdot 18,5}{180} = \\dfrac{2115}{180} = 11,75$ (triệu đồng).',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian $Oxyz$, cho điểm $A(1; 0; 1)$. Tìm tọa độ điểm $C$ thỏa mãn $\\overrightarrow{AC} = (3; 3; 0)$?',
    options: [
      { key: 'A', text: '$C(2; 3; 1)$.' },
      { key: 'B', text: '$C(3; 3; 0)$.' },
      { key: 'C', text: '$C(-3; -3; -1)$.' },
      { key: 'D', text: '$C(4; 3; 1)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Ta có $\\overrightarrow{AC} = (x_C - 1; y_C - 0; z_C - 1) = (3; 3; 0) \\Rightarrow \\begin{cases} x_C = 4 \\\\ y_C = 3 \\\\ z_C = 1 \\end{cases} \\Rightarrow C(4; 3; 1)$.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $f(x)$ với $x \\in \\mathbb{R}$ thỏa mãn $f(x) = 2 - f(-x)$.\nXét hàm số $g(x) = f(x) + \\dfrac{2x^3}{\\cos x + 2}$. Biết $g(a) = 2$, khi đó $g(-a)$ bằng',
    options: [
      { key: 'A', text: '$-2$.' },
      { key: 'B', text: '$0$.' },
      { key: 'C', text: '$1$.' },
      { key: 'D', text: '$4$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $f(x) + f(-x) = 2$ với mọi $x \\in \\mathbb{R}$.\n' +
      'Do đó $g(a) + g(-a) = [f(a) + f(-a)] + \\dfrac{2a^3}{\\cos a + 2} + \\dfrac{2(-a)^3}{\\cos(-a) + 2} = 2 + 0 = 2$.\n' +
      'Vì $g(a) = 2$ nên $g(-a) = 2 - g(a) = 2 - 2 = 0$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho cấp số cộng $(a_n)$ có tổng $n$ số hạng đầu là $S_n$, biết $a_2 = 3, a_{2n} = 2a_n + 1$. Nếu $S_n + a_{n+1} = 100$ thì $n =$',
    options: [
      { key: 'A', text: '$8$.' },
      { key: 'B', text: '$9$.' },
      { key: 'C', text: '$10$.' },
      { key: 'D', text: '$11$' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gọi $d$ là công sai của cấp số cộng $(a_n)$. Từ $a_{2n} = 2a_n + 1$ với mọi $n \\ge 1$:\n' +
      'Cho $n = 1$: $a_2 = 2a_1 + 1 \\Rightarrow 3 = 2a_1 + 1 \\Rightarrow a_1 = 1$.\n' +
      'Suy ra $d = a_2 - a_1 = 3 - 1 = 2$, do đó $a_n = 2n - 1$ và $S_n = n^2$.\n' +
      'Khi đó $S_n + a_{n+1} = 100 \\Leftrightarrow n^2 + (2n + 1) = 100 \\Leftrightarrow (n + 1)^2 = 100 \\Leftrightarrow n + 1 = 10 \\Leftrightarrow n = 9$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho đồ thị của hàm số $y = f(x)$ và đường thẳng $d$ như hình vẽ.\nBiết $d$ là tiếp tuyến của đồ thị hàm số tại điểm có hoành độ $x = 4$.\nTính giá trị của $f(4) \\cdot f\'(4)$.',
    diagramType: 'DE17_GRAPH_P1_Q12',
    options: [
      { key: 'A', text: '$2$' },
      { key: 'B', text: '$\\dfrac{9}{4}$' },
      { key: 'C', text: '$4$' },
      { key: 'D', text: '$\\dfrac{16}{3}$' },
    ],
    correctAnswer: 'B',
    explanation:
      'Từ đồ thị ta thấy tiếp điểm của $d$ và đồ thị hàm số $y = f(x)$ là $M(4; 3)$, nên $f(4) = 3$.\n' +
      'Đường thẳng tiếp tuyến $d$ đi qua gốc tọa độ $O(0; 0)$ và điểm $M(4; 3)$ nên hệ số góc của $d$ là $f\'(4) = \\dfrac{3 - 0}{4 - 0} = \\dfrac{3}{4}$.\n' +
      'Vậy $f(4) \\cdot f\'(4) = 3 \\cdot \\dfrac{3}{4} = \\dfrac{9}{4}$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Cho hàm số $y = f(x) = \\dfrac{2x^2 - 5x + 9}{x - 5}$. Các mệnh đề sau đúng hay sai?',
    statements: [
      {
        key: 'a',
        text: 'Đồ thị hàm số cắt trục tung tại điểm có tung độ bằng $-\\dfrac{9}{5}$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Hàm số nghịch biến trên khoảng $(1; 9)$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Có đúng một điểm trên đồ thị hàm số cách đều hai trục tọa độ.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Đồ thị hàm số có đường tiệm cận đứng là $y = 5$.',
        correct: false,
      },
    ],
    explanation:
      'a) **Đúng**. Thay $x = 0$ vào hàm số ta được $y(0) = -\\dfrac{9}{5}$.\n' +
      'b) **Sai**. Hàm số không xác định tại $x = 5 \\in (1; 9)$ nên không nghịch biến trên cả khoảng $(1; 9)$ (hàm số chỉ nghịch biến trên từng khoảng $(1; 5)$ và $(5; 9)$).\n' +
      'c) **Sai**. Điểm $M(x; y)$ cách đều hai trục tọa độ khi $|y| = |x| \\Leftrightarrow y = x$ hoặc $y = -x$.\n' +
      '• Với $y = x \\Leftrightarrow 2x^2 - 5x + 9 = x^2 - 5x \\Leftrightarrow x^2 + 9 = 0$ (vô nghiệm).\n' +
      '• Với $y = -x \\Leftrightarrow 2x^2 - 5x + 9 = -x^2 + 5x \\Leftrightarrow 3x^2 - 10x + 9 = 0$ ($\\Delta\' = 25 - 27 = -2 < 0$, vô nghiệm).\n' +
      'Vậy không có điểm nào trên đồ thị cách đều hai trục tọa độ.\n' +
      'd) **Sai**. Đường tiệm cận đứng của đồ thị hàm số có phương trình là $x = 5$ (không phải $y = 5$).',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Cho hàm số liên tục $f(x)$ có bảng xét dấu của hàm số đạo hàm $y = f\'(x)$ như hình vẽ.',
    diagramType: 'DE17_SIGN_TABLE_P2_Q2',
    statements: [
      {
        key: 'a',
        text: 'Hàm số $f(x)$ có $2$ điểm cực đại và $2$ điểm cực tiểu.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Hàm số $f(x)$ đồng biến trên một khoảng chứa $x = 1$.',
        correct: true,
      },
      {
        key: 'c',
        text: '$f(1) > f(2)$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Giả sử $f(t)$ là nhiệt độ (đơn vị: $^\\circ\\text{C}$) của một mẫu vật chất trong một phản ứng hóa học tại thời điểm $t$ giờ ($t \\in [0; 3]$). Biết $f\'(t)$ biểu thị tốc độ biến thiên nhiệt độ của mẫu vật chất và được mô tả bởi bảng xét dấu trên. Trong suốt quá trình theo dõi từ $t = 0$ đến $t = 3$ giờ, nhiệt độ của mẫu vật chất đạt giá trị cao nhất tại thời điểm $t = 1$ giờ.',
        correct: false,
      },
    ],
    explanation:
      'a) **Sai**. Đạo hàm $f\'(x)$ chỉ đổi dấu tại $3$ điểm $x = -1$ (từ $-$ sang $+$), $x = 2$ (từ $+$ sang $-$) và $x = 3$ (từ $-$ sang $+$). Tại $x = 1$, $f\'(x)$ không đổi dấu (đều mang dấu $+$). Vì $f(x)$ liên tục trên $\\mathbb{R}$ nên hàm số chỉ có $1$ điểm cực đại ($x = 2$) và $2$ điểm cực tiểu ($x = -1, x = 3$).\n' +
      'b) **Đúng**. Vì $f(x)$ liên tục tại $x = 1$ và $f\'(x) > 0, \\forall x \\in (-1; 1) \\cup (1; 2)$ nên hàm số $f(x)$ đồng biến trên toàn khoảng $(-1; 2)$ chứa $x = 1$.\n' +
      'c) **Sai**. Vì $f(x)$ đồng biến trên đoạn $[1; 2]$ nên $f(1) < f(2)$.\n' +
      'd) **Sai**. Trên đoạn $[0; 3]$, hàm số $f(t)$ đồng biến trên $[0; 2]$ và nghịch biến trên $[2; 3]$, nên nhiệt độ đạt giá trị cao nhất tại thời điểm $t = 2$ giờ (không phải $t = 1$ giờ).',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong không gian với hệ trục tọa độ $Oxyz$ (đơn vị: m), cho hình chóp $P.ABC$ có $PA \\perp (ABC)$, $AB \\perp BC$, $AB = BC = 2$, $PA = 2\\sqrt{3}$. Đỉnh $A$ trùng với gốc tọa độ $O$; tia $AB$ trùng với tia $Ox$, tia $AP$ trùng với tia $Oz$ và tia $Oy$ song song, cùng hướng với $\\overrightarrow{BC}$. (tham khảo hình vẽ)\nĐiểm $D$ di chuyển trong miền tam giác $PAB$ (kể cả biên) và thỏa mãn $AD \\perp CD$.',
    diagramType: 'DE17_PYRAMID_P2_Q3',
    statements: [
      {
        key: 'a',
        text: 'Góc giữa đường thẳng $PB$ và mặt phẳng $(ABC)$ bằng $\\dfrac{\\pi}{3}$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Giá trị lớn nhất của thể tích khối chóp $C.ABD$ bằng $2$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Độ dài quỹ tích của điểm $D$ bằng $\\dfrac{2\\pi}{3}$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Khi $CD$ và $AB$ là hai đường thẳng chéo nhau, miền giá trị của cosin góc giữa $CD$ và $AB$ là $\\left[\\dfrac{\\sqrt{5}}{10}; \\dfrac{\\sqrt{2}}{2}\\right)$.',
        correct: true,
      },
    ],
    explanation:
      'a) **Đúng**. Vì $PA \\perp (ABC)$ nên góc giữa $PB$ và $(ABC)$ là $\\widehat{PBA}$. Ta có $\\tan\\widehat{PBA} = \\dfrac{PA}{AB} = \\dfrac{2\\sqrt{3}}{2} = \\sqrt{3} \\Rightarrow \\widehat{PBA} = \\dfrac{\\pi}{3}$.\n' +
      'b) **Sai**. Vì $BC \\perp AB$ và $BC \\perp PA$ nên $BC \\perp (PAB) \\Rightarrow BC \\perp BD$. Mặt khác $AD \\perp CD$, theo định lý ba đường vuông góc suy ra $AD \\perp BD$, tức là $D$ thuộc đường tròn đường kính $AB = 2$ (bán kính $R = 1$) trong mặt phẳng $(PAB)$. Chiều cao từ $D$ đến $AB$ lớn nhất bằng $R = 1 \\Rightarrow \\max S_{\\triangle ABD} = \\dfrac{1}{2} \\cdot 2 \\cdot 1 = 1$. Khi đó $\\max V_{C.ABD} = \\dfrac{1}{3} \\cdot BC \\cdot \\max S_{\\triangle ABD} = \\dfrac{1}{3} \\cdot 2 \\cdot 1 = \\dfrac{2}{3} \\neq 2$.\n' +
      'c) **Đúng**. Gọi $I(1; 0; 0)$ là trung điểm $AB$. Trong mặt phẳng $(PAB)$, đường tròn đường kính $AB$ có tâm $I$, bán kính $R = 1$. Vì $\\widehat{PAB} = 90^\\circ$ và $\\widehat{PBA} = 60^\\circ$ nên cạnh $PB$ cắt đường tròn tại điểm $M$ với $\\triangle IBM$ đều ($\\widehat{MIB} = 60^\\circ \\Rightarrow \\widehat{AIM} = 120^\\circ$). Phần đường tròn nằm trong miền tam giác $PAB$ là cung $AM$ có số đo $120^\\circ = \\dfrac{2\\pi}{3}$ rad, bán kính $R = 1$, nên độ dài quỹ tích là $L = R \\cdot \\dfrac{2\\pi}{3} = \\dfrac{2\\pi}{3}$.\n' +
      'd) **Đúng**. Đặt $\\widehat{DAB} = \\varphi$. Vì $D$ thuộc cung $AM$ (với $\\widehat{MAB} = 30^\\circ$) và $CD, AB$ chéo nhau nên $D \\notin AB \\Rightarrow \\varphi \\in [30^\\circ; 90^\\circ)$. Khi đó $BD = 2\\sin\\varphi$, hình chiếu của $CD$ lên $AB$ bằng $BD\\sin\\varphi = 2\\sin^2\\varphi$, và $CD = \\sqrt{BD^2 + BC^2} = 2\\sqrt{\\sin^2\\varphi + 1}$. Do đó $\\cos(CD, AB) = \\dfrac{\\sin^2\\varphi}{\\sqrt{\\sin^2\\varphi + 1}}$ đồng biến theo $t = \\sin^2\\varphi \\in \\left[\\dfrac{1}{4}; 1\\right)$, nên miền giá trị của $\\cos(CD, AB)$ là $\\left[\\dfrac{\\sqrt{5}}{10}; \\dfrac{\\sqrt{2}}{2}\\right)$.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Số liệu thống kê chiều cao (đơn vị tính chiều cao: cm) của tất cả các cây vú sữa trong vườn ươm của một lâm trường được thể hiện trên biểu đồ tần số sau:\nChiều cao của cây vú sữa (bảng bên)',
    diagramType: 'DE17_HISTOGRAM_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Nếu tăng số cây của mỗi nhóm lên gấp $3$ lần thì phương sai của mẫu số liệu ghép nhóm mới cũng tăng lên gấp $3$ lần.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Chiều cao trung bình (kết quả làm tròn đến hàng phần trăm) của các cây vú sữa trong vườn ươm là $96,16\\text{cm}$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Nếu trong vườn ươm nói trên, cây vú sữa thấp nhất có chiều cao $71\\text{cm}$ và cây vú sữa cao nhất có chiều cao $117\\text{cm}$ thì khoảng biến thiên của mẫu số liệu ghép nhóm đã cho lớn hơn khoảng biến thiên của mẫu số liệu gốc là $4\\text{cm}$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Chọn ngẫu nhiên đồng thời $4$ cây trong vườn ươm. Xác suất để trong $4$ cây được chọn có đủ $3$ loại: cây thấp (chiều cao dưới $90\\text{ cm}$), cây trung bình (chiều cao từ $90\\text{ cm}$ đến dưới $100\\text{ cm}$) và cây cao (chiều cao từ $100\\text{ cm}$ trở lên), đồng thời số cây cao không vượt quá số cây thấp là $\\dfrac{464}{1717}$.',
        correct: true,
      },
    ],
    explanation:
      'a) **Sai**. Khi nhân tần số của tất cả các nhóm với cùng một hằng số dương ($k = 3$), tần số tương đối của mỗi nhóm không đổi nên số trung bình và phương sai của mẫu số liệu ghép nhóm giữ nguyên không đổi.\n' +
      'b) **Sai**. Tổng số cây là $n = 9 + 20 + 33 + 25 + 15 = 102$. Giá trị đại diện các nhóm là $75, 85, 95, 105, 115$. Chiều cao trung bình là $\\bar{x} = \\dfrac{9 \\cdot 75 + 20 \\cdot 85 + 33 \\cdot 95 + 25 \\cdot 105 + 15 \\cdot 115}{102} = \\dfrac{9860}{102} \\approx 96,67\\text{ cm} \\neq 96,16\\text{ cm}$.\n' +
      'c) **Đúng**. Khoảng biến thiên của mẫu số liệu ghép nhóm là $R_{\\text{ghép}} = 120 - 70 = 50\\text{ cm}$. Khoảng biến thiên của mẫu số liệu gốc là $R_{\\text{gốc}} = 117 - 71 = 46\\text{ cm}$. Hiệu số là $50 - 46 = 4\\text{ cm}$.\n' +
      'd) **Đúng**. Số cây thấp ($< 90\\text{ cm}$) là $9 + 20 = 29$; số cây trung bình ($[90; 100)$) là $33$; số cây cao ($\\ge 100\\text{ cm}$) là $25 + 15 = 40$. Tổng cộng $102$ cây. Chọn $4$ cây có đủ $3$ loại và số cây cao $\\le$ số cây thấp gồm $2$ trường hợp:\n' +
      '• TH1 ($2$ thấp, $1$ trung bình, $1$ cao): $C_{29}^2 \\cdot C_{33}^1 \\cdot C_{40}^1 = 406 \\cdot 33 \\cdot 40 = 535\\,920$.\n' +
      '• TH2 ($1$ thấp, $2$ trung bình, $1$ cao): $C_{29}^1 \\cdot C_{33}^2 \\cdot C_{40}^1 = 29 \\cdot 528 \\cdot 40 = 612\\,480$.\n' +
      'Xác suất là $P = \\dfrac{535\\,920 + 612\\,480}{C_{102}^4} = \\dfrac{1\\,148\\,400}{4\\,249\\,575} = \\dfrac{464}{1717}$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Một nguồn âm đẳng hướng đặt tại điểm $O$ có công suất truyền âm không đổi. Mức cường độ âm tại điểm $M$ cách $O$ một khoảng $R$ được tính bởi công thức $L_M = \\log \\dfrac{k}{R^2}\\text{ (Ben)}$ với $k$ là hằng số. Biết điểm $O$ thuộc đoạn thẳng $AB$ và mức cường độ âm tại $A$ và $B$ lần lượt là $L_A = 5\\text{ (Ben)}$ và $L_B = 7\\text{ (Ben)}$. Tính mức cường độ âm tại trung điểm $AB$ (kết quả làm tròn đến hàng phần trăm).',
    correctAnswer: '5.69',
    explanation:
      'Từ $L_M = \\log \\dfrac{k}{R^2}$ suy ra $\\dfrac{k}{R^2} = 10^{L_M} \\Rightarrow R = \\sqrt{k} \\cdot 10^{-L_M/2}$.\n' +
      'Do đó $OA = \\sqrt{k} \\cdot 10^{-5/2}$ và $OB = \\sqrt{k} \\cdot 10^{-7/2} = \\dfrac{1}{10}OA$.\n' +
      'Gọi $I$ là trung điểm của đoạn thẳng $AB$. Vì $O$ thuộc đoạn thẳng $AB$ nên khoảng cách từ $O$ đến trung điểm $I$ là:\n' +
      '$OI = \\dfrac{|OA - OB|}{2} = \\dfrac{OA - 0,1\\,OA}{2} = 0,45\\,OA = 0,45\\sqrt{k} \\cdot 10^{-5/2}$.\n' +
      'Mức cường độ âm tại trung điểm $I$ của $AB$ là:\n' +
      '$L_I = \\log \\dfrac{k}{OI^2} = \\log \\left(\\dfrac{10^5}{0,45^2}\\right) = 5 - 2\\log(0,45) \\approx 5,69\\text{ (Ben)}$.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Cho hàm số bậc hai $y = f(x)$ có hệ số của $x^2$ bằng $-1$. Hai đường thẳng $d_1, d_2$ lần lượt tiếp xúc với đồ thị hàm số tại $A, B$ như hình vẽ.\nBiết $CD = DO$, $d_1 : y = 2x + a$, $d_2 : y = mx + 17$. Tính $m$.',
    diagramType: 'DE17_PARABOLA_P3_Q2',
    correctAnswer: '-4',
    explanation:
      'Giả sử $f(x) = -x^2 + bx + c$. Điểm $A$ nằm trên trục tung $Oy$ nên $A(0; c)$.\n' +
      'Đạo hàm $f\'(x) = -2x + b$. Tiếp tuyến tại $A(0; c)$ là $d_1 : y = f\'(0)x + c = bx + c$.\n' +
      'Đối chiếu với $d_1 : y = 2x + a \\Rightarrow b = 2$ và $c = a > 0$.\n' +
      'Giao điểm của $d_1$ với trục $Ox$ là $C\\left(-\\dfrac{a}{2}; 0\\right)$. Vì $CD = DO$ nên điểm $D$ (giao điểm bên trái của parabol với $Ox$) có tọa độ $D\\left(-\\dfrac{a}{4}; 0\\right)$.\n' +
      'Vì $D$ thuộc parabol $y = -x^2 + 2x + a$ nên:\n' +
      '$-\\left(-\\dfrac{a}{4}\\right)^2 + 2\\left(-\\dfrac{a}{4}\\right) + a = 0 \\Leftrightarrow -\\dfrac{a^2}{16} + \\dfrac{a}{2} = 0 \\Rightarrow a = 8$ (vì $a > 0$).\n' +
      'Khi đó $f(x) = -x^2 + 2x + 8$. Giả sử tiếp điểm $B(x_0; y_0)$ với $x_0 > 0$.\n' +
      'Phương trình tiếp tuyến $d_2$ tại $B$ là: $y = (-2x_0 + 2)(x - x_0) - x_0^2 + 2x_0 + 8 = (-2x_0 + 2)x + x_0^2 + 8$.\n' +
      'Đối chiếu với $d_2 : y = mx + 17 \\Rightarrow x_0^2 + 8 = 17 \\Rightarrow x_0 = 3$ (vì $x_0 > 0$).\n' +
      'Vậy hệ số góc $m = -2x_0 + 2 = -2(3) + 2 = -4$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Như hình vẽ, trong hình lập phương $ABCD.A_1B_1C_1D_1$, điểm $E$ là trung điểm của cạnh $CC_1$. Gọi giao tuyến của mặt phẳng $(AD_1E)$ với mặt phẳng $(ABCD)$ là $l_1$, giao tuyến của mặt phẳng $(AD_1E)$ với mặt phẳng $(ABB_1A_1)$ là $l_2$.\nBiết góc giữa đường thẳng $AB$ với $l_1, l_2$ lần lượt là $\\alpha, \\beta$. Khi đó $\\tan(\\alpha + \\beta)$ bằng bao nhiêu?',
    diagramType: 'DE17_CUBE_P3_Q3',
    correctAnswer: '1.33',
    explanation:
      'Đặt cạnh hình lập phương bằng $1$. Trong mặt phẳng $(CDD_1C_1)$, kéo dài $D_1E$ cắt $DC$ tại $F$.\n' +
      'Vì $E$ là trung điểm của $CC_1$ và $CC_1 \\parallel DD_1$ nên $C$ là trung điểm của $DF \\Rightarrow DF = 2$.\n' +
      '• Giao tuyến $l_1$ của $(AD_1E)$ và $(ABCD)$ là đường thẳng $AF$. Vì $AB \\parallel DF$ và $AD \\perp DF$ nên góc $\\alpha$ giữa $AB$ và $l_1$ là $\\widehat{DFA}$, với $\\tan\\alpha = \\dfrac{AD}{DF} = \\dfrac{1}{2}$.\n' +
      '• Mặt phẳng $(AD_1E)$ cắt hai mặt phẳng song song $(CDD_1C_1)$ và $(ABB_1A_1)$ theo hai giao tuyến song song là $D_1E$ và $l_2$. Trong mặt phẳng $(CDD_1C_1)$, góc giữa $AB$ (song song $DC$) và $l_2$ (song song $D_1F$) là $\\beta = \\widehat{D_1FD}$, với $\\tan\\beta = \\dfrac{DD_1}{DF} = \\dfrac{1}{2}$.\n' +
      'Vậy $\\tan(\\alpha + \\beta) = \\dfrac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta} = \\dfrac{\\dfrac{1}{2} + \\dfrac{1}{2}}{1 - \\dfrac{1}{4}} = \\dfrac{4}{3} \\approx 1,33$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Hai chiếc flycam được điều khiển cùng bay lên tại một địa điểm. Sau một thời gian bay, chiếc flycam thứ nhất cách điểm xuất phát về phía Bắc $20\\,(m)$ và về phía Tây $10\\,(m)$, đồng thời cách mặt đất $0,7\\,(m)$. Chiếc flycam thứ hai cách điểm xuất phát về phía Nam $30\\,(m)$ và về phía Đông $25\\,(m)$, đồng thời cách mặt đất $1\\,(m)$. Trên mặt đất, người ta xác định một vị trí sao cho tổng khoảng cách từ đó đến hai chiếc flycam ngắn nhất. Tính khoảng cách $(m)$ từ điểm xuất phát đến vị trí vừa xác định được (Kết quả làm tròn đến hàng phần trăm). (Trích đề thi thử Cụm liên trường Hải Phòng 2026)',
    correctAnswer: '4.45',
    explanation:
      'Chọn hệ trục tọa độ $Oxyz$ với gốc $O(0; 0; 0)$ tại điểm xuất phát trên mặt đất $(Oxy)$, trục $Ox$ hướng về phía Đông, trục $Oy$ hướng về phía Bắc, trục $Oz$ hướng thẳng đứng lên trên.\n' +
      'Khi đó tọa độ chiếc flycam thứ nhất là $A(-10; 20; 0,7)$ và chiếc flycam thứ hai là $B(25; -30; 1)$.\n' +
      'Gọi $A\'(-10; 20; -0,7)$ là điểm đối xứng với $A$ qua mặt đất $(Oxy)$.\n' +
      'Với điểm $M(x; y; 0) \\in (Oxy)$, ta có $MA + MB = MA\' + MB \\ge A\'B$. Dấu bằng xảy ra khi $M$ là giao điểm của đoạn thẳng $A\'B$ với mặt phẳng $(Oxy)$.\n' +
      'Điểm $M$ chia đoạn nối hình chiếu $A_0(-10; 20; 0)$ và $B_0(25; -30; 0)$ theo tỉ số $\\dfrac{0,7}{1} = \\dfrac{7}{10}$:\n' +
      '$\\begin{cases} x_M = \\dfrac{10(-10) + 7(25)}{17} = \\dfrac{75}{17} \\\\ y_M = \\dfrac{10(20) + 7(-30)}{17} = -\\dfrac{10}{17} \\end{cases} \\Rightarrow OM = \\sqrt{\\left(\\dfrac{75}{17}\\right)^2 + \\left(-\\dfrac{10}{17}\\right)^2} = \\dfrac{5\\sqrt{229}}{17} \\approx 4,45\\text{ (m)}$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Có $6$ khối lập phương có màu khác nhau. Dưới đây là các thông tin về việc đặt các khối lập phương vào những ô trên bảng có màu tương ứng với màu của các khối lập phương.\n' +
      '* Tất cả các khối lập phương đều được đặt vào các ô trên bảng.\n' +
      '* Có đúng $2$ khối lập phương được đặt vào ô có cùng màu với nó, các khối còn lại được đặt vào ô có màu khác màu của chúng.\n' +
      'Theo đó, có bao nhiêu cách sắp xếp khác nhau?',
    diagramType: 'DE17_COLOR_CUBES_P3_Q5',
    correctAnswer: '135',
    explanation:
      '• Bước 1: Chọn $2$ khối lập phương trong $6$ khối để đặt vào đúng ô có cùng màu với chúng: có $C_6^2 = 15$ cách.\n' +
      '• Bước 2: $4$ khối lập phương còn lại phải được đặt vào $4$ ô còn lại sao cho không có khối nào nằm ở ô cùng màu với nó (số hoán vị không có điểm cố định $D_4$ của $4$ phần tử):\n' +
      '$D_4 = 4!\\left(1 - \\dfrac{1}{1!} + \\dfrac{1}{2!} - \\dfrac{1}{3!} + \\dfrac{1}{4!}\\right) = 9$ cách.\n' +
      'Vậy tổng số cách sắp xếp thỏa mãn là $15 \\times 9 = 135$ cách.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Xét một hình nón tròn xoay có bán kính đáy là $1\\text{cm}$, chiều cao là $2\\text{ cm}$. Gọi $A, B$ là hai hình trụ tròn xoay nội tiếp hình nón, cùng trục với hình nón. Đáy dưới của hình trụ $A$ nằm trên mặt đáy của hình nón; đáy dưới của hình trụ $B$ nằm trên mặt đáy trên của hình trụ $A$; đường tròn ở đáy trên của hình trụ $A, B$ nằm trên mặt xung quanh của hình nón. Hãy tìm giá trị lớn nhất của tổng thể tích $V$ (đơn vị:$\\text{cm}^3$) của hai hình trụ $A, B$ (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần trăm)',
    diagramType: 'DE17_CONE_CYLINDERS_P3_Q6',
    correctAnswer: '1.28',
    explanation:
      'Gọi $x, y$ lần lượt là bán kính đáy của hình trụ $A$ và hình trụ $B$ ($0 < y < x < 1$).\n' +
      'Theo định lý Ta-lét trong thiết diện qua trục của hình nón ($R = 1, h = 2$):\n' +
      '• Khoảng cách từ đỉnh hình nón đến đáy trên của trụ $B$ là $2y$.\n' +
      '• Khoảng cách từ đỉnh hình nón đến đáy trên của trụ $A$ là $2x$.\n' +
      'Do đó chiều cao của hình trụ $B$ là $h_B = 2(x - y)$ và chiều cao của hình trụ $A$ là $h_A = 2(1 - x)$.\n' +
      'Tổng thể tích của hai hình trụ là:\n' +
      '$V = V_A + V_B = 2\\pi\\left[x^2(1 - x) + y^2(x - y)\\right]$.\n' +
      'Với $x$ cố định, hàm $g(y) = y^2(x - y)$ đạt giá trị lớn nhất khi $y = \\dfrac{2}{3}x$, khi đó $\\max g(y) = \\dfrac{4}{27}x^3$.\n' +
      'Thay vào $V$ ta được: $V(x) = 2\\pi\\left(x^2 - x^3 + \\dfrac{4}{27}x^3\\right) = 2\\pi\\left(x^2 - \\dfrac{23}{27}x^3\\right)$.\n' +
      'Xét đạo hàm $V\'(x) = 2\\pi\\left(2x - \\dfrac{23}{9}x^2\\right) = 0 \\Rightarrow x = \\dfrac{18}{23} \\in (0; 1)$.\n' +
      'Giá trị lớn nhất của tổng thể tích là:\n' +
      '$V_{\\max} = 2\\pi \\cdot \\dfrac{1}{3} \\cdot \\left(\\dfrac{18}{23}\\right)^2 = \\dfrac{216\\pi}{529} \\approx 1,28\\text{ (cm}^3\\text{)}$.',
  },
];
