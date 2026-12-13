import { Question } from '../types';

export const QUESTIONS_DE19: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $f(x)$ xác định trên $R$ thỏa mãn đồng thời hai điều kiện: $f(x)$ là hàm số lẻ và $f(x) = x^2$ với mọi $x \\le 0$. Giá trị của $f(2)$ bằng',
    options: [
      { key: 'A', text: '$-4$.' },
      { key: 'B', text: '$-2$.' },
      { key: 'C', text: '$0$.' },
      { key: 'D', text: '$4$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Vì $f(x)$ là hàm số lẻ trên $\\mathbb{R}$ nên $f(2) = -f(-2)$.\n' +
      'Do $-2 \\le 0$ nên $f(-2) = (-2)^2 = 4$.\n' +
      'Suy ra $f(2) = -4$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Tập nghiệm của phương trình $\\cot x = -1$ là',
    options: [
      { key: 'A', text: '$S = \\left\\{\\dfrac{\\pi}{4} + k2\\pi, k \\in \\mathbb{Z}\\right\\}$.' },
      { key: 'B', text: '$S = \\left\\{\\dfrac{\\pi}{4} + k\\pi, k \\in \\mathbb{Z}\\right\\}$.' },
      { key: 'C', text: '$S = \\left\\{\\dfrac{3\\pi}{4} + k2\\pi, k \\in \\mathbb{Z}\\right\\}$.' },
      { key: 'D', text: '$S = \\left\\{\\dfrac{3\\pi}{4} + k\\pi, k \\in \\mathbb{Z}\\right\\}$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Ta có $\\cot x = -1 \\Leftrightarrow \\cot x = \\cot\\left(\\dfrac{3\\pi}{4}\\right) \\Leftrightarrow x = \\dfrac{3\\pi}{4} + k\\pi$ ($k \\in \\mathbb{Z}$).',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Giá trị cực tiểu của hàm số $y = 4x^3 - 6x^2 + 11$ bằng',
    options: [
      { key: 'A', text: '$0$.' },
      { key: 'B', text: '$1$.' },
      { key: 'C', text: '$9$.' },
      { key: 'D', text: '$11$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ta có $y\' = 12x^2 - 12x = 0 \\Leftrightarrow x = 0$ hoặc $x = 1$.\n' +
      'Đạo hàm cấp hai $y\'\' = 24x - 12$. Tại $x = 1$, $y\'\'(1) = 12 > 0$ nên hàm số đạt cực tiểu tại $x = 1$.\n' +
      'Giá trị cực tiểu của hàm số là $y(1) = 4(1)^3 - 6(1)^2 + 11 = 9$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Hàm số $y = -2x^3 + 9x^2 + 24x - 114$ đồng biến trên khoảng nào dưới đây ?',
    options: [
      { key: 'A', text: '$(-1; 4)$.' },
      { key: 'B', text: '$(-4; -1)$.' },
      { key: 'C', text: '$(-\\infty; -1)$.' },
      { key: 'D', text: '$(4; +\\infty)$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ta có $y\' = -6x^2 + 18x + 24 = -6(x^2 - 3x - 4) = -6(x + 1)(x - 4)$.\n' +
      '$y\' > 0 \\Leftrightarrow -1 < x < 4$.\n' +
      'Vậy hàm số đồng biến trên khoảng $(-1; 4)$.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2x - 4}{x + 2}$ là đường thẳng có phương trình',
    options: [
      { key: 'A', text: '$y = 2$.' },
      { key: 'B', text: '$y = -2$.' },
      { key: 'C', text: '$x = 2$.' },
      { key: 'D', text: '$x = -2$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ta có $\\lim_{x \\to \\pm\\infty} \\dfrac{2x - 4}{x + 2} = 2$.\n' +
      'Do đó đường thẳng $y = 2$ là tiệm cận ngang của đồ thị hàm số.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Hướng tới kỳ thi tốt nghiệp THPT, học sinh hai lớp chất lượng cao 12A và 12B của trường NQH tham gia một kỳ thi thử môn Toán. Kết quả (số học sinh) theo các khoảng điểm như sau:\n' +
      'Khi so sánh, các giá trị điểm trung bình và độ phân tán điểm đo bằng độ lệch chuẩn (được ước lượng theo công thức cho mẫu số liệu ghép nhóm) của hai lớp. Nhận định nào sau đây đúng?',
    diagramType: 'DE19_TABLE_P1_Q6',
    options: [
      { key: 'A', text: 'Lớp 12B có điểm trung bình cao hơn và độ phân tán điểm cao hơn lớp 12A.' },
      { key: 'B', text: 'Lớp 12B có điểm trung bình cao hơn và độ phân tán điểm thấp hơn lớp 12A.' },
      { key: 'C', text: 'Lớp 12B có điểm trung bình cao hơn lớp 12A, và độ phân tán điểm của hai lớp bằng nhau.' },
      { key: 'D', text: 'Lớp 12A có điểm trung bình cao hơn lớp 12B, và độ phân tán điểm của hai lớp bằng nhau.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Cả hai lớp đều có cỡ mẫu $n = 40$. Giá trị đại diện các nhóm là $5,5$; $6,5$; $7,5$; $8,5$; $9,5$.\n' +
      '• Lớp 12A: $\\bar{x}_{12A} = \\dfrac{5\\cdot 5,5 + 11\\cdot 6,5 + 13\\cdot 7,5 + 8\\cdot 8,5 + 3\\cdot 9,5}{40} = 7,325$; phương sai $s_{12A}^2 = 1,244375$.\n' +
      '• Lớp 12B: $\\bar{x}_{12B} = \\dfrac{3\\cdot 5,5 + 5\\cdot 6,5 + 22\\cdot 7,5 + 2\\cdot 8,5 + 8\\cdot 9,5}{40} = 7,675$; phương sai $s_{12B}^2 = 1,244375$.\n' +
      'Suy ra lớp 12B có điểm trung bình cao hơn lớp 12A, và độ lệch chuẩn (độ phân tán điểm) của hai lớp bằng nhau ($s_{12A} = s_{12B} \\approx 1,1155$).',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hình hộp $ABCD.A\'B\'C\'D\'$ (như hình vẽ bên). Khẳng định nào trong các khẳng định sau đây là đúng ?',
    diagramType: 'DE19_BOX_P1_Q7',
    options: [
      { key: 'A', text: '$\\overrightarrow{BC} + \\overrightarrow{BA} + \\overrightarrow{BD\'} = \\overrightarrow{BB\'}$.' },
      { key: 'B', text: '$\\overrightarrow{AD} + \\overrightarrow{D\'C\'} + \\overrightarrow{CC\'} = \\overrightarrow{AC\'}$.' },
      { key: 'C', text: '$\\overrightarrow{BC} + \\overrightarrow{BA} = \\overrightarrow{D\'A\'} + \\overrightarrow{D\'C\'}$.' },
      { key: 'D', text: '$\\overrightarrow{BA} + \\overrightarrow{DD\'} + \\overrightarrow{BD\'} = \\overrightarrow{BC}$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Trong hình hộp $ABCD.A\'B\'C\'D\'$, ta có $\\overrightarrow{D\'C\'} = \\overrightarrow{DC}$.\n' +
      'Do đó $\\overrightarrow{AD} + \\overrightarrow{D\'C\'} + \\overrightarrow{CC\'} = \\overrightarrow{AD} + \\overrightarrow{DC} + \\overrightarrow{CC\'} = \\overrightarrow{AC} + \\overrightarrow{CC\'} = \\overrightarrow{AC\'}$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ tọa độ $Oxyz$, cho hai vectơ $\\vec{m} = (1; 1; 4)$, $\\vec{n} = (4; 1; 1)$. Vectơ nào dưới đây vuông góc với cả hai vectơ $\\vec{m}$ và $\\vec{n}$?',
    options: [
      { key: 'A', text: '$\\vec{a} = (1; 5; 1)$.' },
      { key: 'B', text: '$\\vec{b} = (1; -5; 1)$.' },
      { key: 'C', text: '$\\vec{c} = (1; 5; -1)$.' },
      { key: 'D', text: '$\\vec{d} = (-1; 5; 1)$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Tích có hướng của hai vectơ: $[\\vec{m}, \\vec{n}] = (1\\cdot 1 - 4\\cdot 1; 4\\cdot 4 - 1\\cdot 1; 1\\cdot 1 - 1\\cdot 4) = (-3; 15; -3) = -3(1; -5; 1)$.\n' +
      'Vậy vectơ $\\vec{b} = (1; -5; 1)$ vuông góc với cả $\\vec{m}$ và $\\vec{n}$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật và $SA \\perp AD$. Khi đó ta có',
    options: [
      { key: 'A', text: '$(SAC) \\perp (SAB)$.' },
      { key: 'B', text: '$(SCD) \\perp (SAB)$.' },
      { key: 'C', text: '$(SBD) \\perp (SAB)$.' },
      { key: 'D', text: '$(SBC) \\perp (SAB)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Vì $ABCD$ là hình chữ nhật nên $AD \\perp AB$.\n' +
      'Kết hợp với $AD \\perp SA$, ta suy ra $AD \\perp (SAB)$.\n' +
      'Mà $BC \\parallel AD$ nên $BC \\perp (SAB)$. Vì $BC \\subset (SBC)$ nên $(SBC) \\perp (SAB)$.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho $(2x - 1)^4 = a_4 x^4 + a_3 x^3 + a_2 x^2 + a_1 x + a_0$. Khi đó $a_0 + a_2 + a_4 =$',
    options: [
      { key: 'A', text: '$40$.' },
      { key: 'B', text: '$41$.' },
      { key: 'C', text: '$-40$.' },
      { key: 'D', text: '$-41$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Đặt $P(x) = (2x - 1)^4 = a_4 x^4 + a_3 x^3 + a_2 x^2 + a_1 x + a_0$.\n' +
      '• Thay $x = 1$: $P(1) = (2 - 1)^4 = 1 = a_4 + a_3 + a_2 + a_1 + a_0$.\n' +
      '• Thay $x = -1$: $P(-1) = (-2 - 1)^4 = 81 = a_4 - a_3 + a_2 - a_1 + a_0$.\n' +
      'Cộng hai đẳng thức rồi chia cho $2$, ta được $a_0 + a_2 + a_4 = \\dfrac{1 + 81}{2} = 41$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Như hình bên, cho ba điểm $A, B, C$ thuộc parabol $y^2 = 8x$. Biết trọng tâm $G$ của tam giác $ABC$ có tọa độ $\\left(3; \\dfrac{5}{3}\\right)$. Gọi $F$ là tiêu điểm của parabol $y^2 = 8x$.\nTính giá trị $AF + BF + CF$.',
    diagramType: 'DE19_PARABOLA_P1_Q11',
    options: [
      { key: 'A', text: '$15$.' },
      { key: 'B', text: '$16$.' },
      { key: 'C', text: '$17$.' },
      { key: 'D', text: '$18$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Parabol $y^2 = 8x = 2px$ có $p = 4 \\Rightarrow \\dfrac{p}{2} = 2$, tiêu điểm $F(2; 0)$.\n' +
      'Với mọi điểm $M(x; y)$ thuộc parabol, bán kính qua tiêu là $MF = x + \\dfrac{p}{2} = x + 2$.\n' +
      'Vì $G\\left(3; \\dfrac{5}{3}\\right)$ là trọng tâm $\\triangle ABC$ nên $x_A + x_B + x_C = 3x_G = 9$.\n' +
      'Vậy $AF + BF + CF = (x_A + 2) + (x_B + 2) + (x_C + 2) = 9 + 6 = 15$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $f(x) = (x - 1)(x - 2)(x - 3)\\cdots(x - 50)$. Giá trị của $\\dfrac{f\'(3)}{f\'(7)}$ bằng',
    options: [
      { key: 'A', text: '$11881$.' },
      { key: 'B', text: '$11891$.' },
      { key: 'C', text: '$11981$.' },
      { key: 'D', text: '$11918$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Đặt $f(x) = (x - k)g_k(x)$ thì $f\'(k) = g_k(k) = \\prod_{j \\ne k} (k - j)$.\n' +
      '• $f\'(3) = (3 - 1)(3 - 2)(3 - 4)\\cdots(3 - 50) = 2! \\cdot (-1)^{47} \\cdot 47! = -2! \\cdot 47!$.\n' +
      '• $f\'(7) = (7 - 1)\\cdots(7 - 6)(7 - 8)\\cdots(7 - 50) = 6! \\cdot (-1)^{43} \\cdot 43! = -6! \\cdot 43!$.\n' +
      'Do đó $\\dfrac{f\'(3)}{f\'(7)} = \\dfrac{2! \\cdot 47!}{6! \\cdot 43!} = \\dfrac{47 \\cdot 46 \\cdot 45 \\cdot 44}{6 \\cdot 5 \\cdot 4 \\cdot 3} = 47 \\cdot 23 \\cdot 11 = 11891$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Đường thẳng $y = -x + 4$ cắt đồ thị của hai hàm phân thức $y = \\dfrac{1}{x}$, $y = \\dfrac{2}{x}$ trong góc phần tư thứ nhất. Trong các giao điểm đó, gọi các giao điểm gần trục $Oy$ hơn lần lượt là $(x_1; y_1)$, $(x_2; y_2)$.',
    statements: [
      {
        key: 'a',
        text: '$2x_1 > x_2$.',
        correct: false,
      },
      {
        key: 'b',
        text: '$x_2 - x_1 = y_1 - y_2$.',
        correct: true,
      },
      {
        key: 'c',
        text: '$x_1 y_2 + x_2 y_1 > 2x_1 x_2$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Khoảng cách giữa hai giao điểm $(x_1; y_1)$ và $(x_2; y_2)$ bằng $\\sqrt{6} - 2$.',
        correct: true,
      },
    ],
    explanation:
      'Xét phương trình hoành độ giao điểm:\n' +
      '• $-x + 4 = \\dfrac{1}{x} \\Leftrightarrow x^2 - 4x + 1 = 0 \\Rightarrow$ giao điểm gần $Oy$ hơn có $x_1 = 2 - \\sqrt{3}$, $y_1 = 2 + \\sqrt{3}$.\n' +
      '• $-x + 4 = \\dfrac{2}{x} \\Leftrightarrow x^2 - 4x + 2 = 0 \\Rightarrow$ giao điểm gần $Oy$ hơn có $x_2 = 2 - \\sqrt{2}$, $y_2 = 2 + \\sqrt{2}$.\n' +
      'a) Sai. $2x_1 = 4 - 2\\sqrt{3} \\approx 0,536 < 2 - \\sqrt{2} \\approx 0,586 = x_2$.\n' +
      'b) Đúng. Vì cả hai điểm đều nằm trên đường thẳng $x + y = 4$ nên $x_1 + y_1 = x_2 + y_2 = 4 \\Leftrightarrow x_2 - x_1 = y_1 - y_2$.\n' +
      'c) Đúng. $x_1 y_2 + x_2 y_1 \\approx 3,101 > 0,314 \\approx 2x_1 x_2$ (vì $y_1 > x_1 > 0$ và $y_2 > x_2 > 0$ nên $x_1 y_2 + x_2 y_1 > x_1 x_2 + x_2 x_1 = 2x_1 x_2$).\n' +
      'd) Đúng. $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} = \\sqrt{2}(x_2 - x_1) = \\sqrt{2}(\\sqrt{3} - \\sqrt{2}) = \\sqrt{6} - 2$.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Cho hàm bậc ba $f(x)$ có hệ số của số hạng bậc cao nhất bằng $1$, thỏa mãn các điều kiện sau:\n' +
      '(1) Phương trình $f(x) = 0$ chỉ có hai nghiệm thực $\\alpha, \\beta$ ($\\alpha < \\beta$).\n' +
      '(2) Giá trị cực tiểu của hàm số $f(x)$ bằng $-4$.',
    statements: [
      {
        key: 'a',
        text: '$f\'(\\alpha) = 0$.',
        correct: true,
      },
      {
        key: 'b',
        text: '$\\beta = \\alpha + 3$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Nếu $f(0) = 16$ thì $\\alpha^2 + \\beta^2 = 18$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Nếu $f(0) = 16$ thì $f\'(0) = 24$.',
        correct: true,
      },
    ],
    explanation:
      'Vì $f(x)$ là hàm bậc ba có hệ số bậc cao nhất bằng $1 > 0$, phương trình $f(x) = 0$ chỉ có $2$ nghiệm thực $\\alpha < \\beta$ và giá trị cực tiểu là $-4 < 0$ nên giá trị cực đại phải bằng $0$ (đạt tại nghiệm kép $x = \\alpha$).\n' +
      'Do đó $f(x) = (x - \\alpha)^2(x - \\beta)$.\n' +
      'a) Đúng. Vì $x = \\alpha$ là điểm cực đại nên $f\'(\\alpha) = 0$.\n' +
      'b) Đúng. $f\'(x) = (x - \\alpha)(3x - \\alpha - 2\\beta) = 0 \\Rightarrow x_{CT} = \\dfrac{\\alpha + 2\\beta}{3}$.\n' +
      'Giá trị cực tiểu: $f(x_{CT}) = -\\dfrac{4}{27}(\\beta - \\alpha)^3 = -4 \\Leftrightarrow (\\beta - \\alpha)^3 = 27 \\Leftrightarrow \\beta = \\alpha + 3$.\n' +
      'c) Sai. Với $f(0) = 16 \\Leftrightarrow -\\alpha^2(\\alpha + 3) = 16 \\Leftrightarrow \\alpha^3 + 3\\alpha^2 + 16 = 0 \\Leftrightarrow (\\alpha + 4)(\\alpha^2 - \\alpha + 4) = 0 \\Leftrightarrow \\alpha = -4$, suy ra $\\beta = -1$.\n' +
      'Khi đó $\\alpha^2 + \\beta^2 = (-4)^2 + (-1)^2 = 17 \\ne 18$.\n' +
      'd) Đúng. Với $\\alpha = -4, \\beta = -1$, ta có $f\'(0) = (-\\alpha)(-\\alpha - 2\\beta) = 4 \\cdot (4 + 2) = 24$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Thầy giáo thống kê lại điểm trung bình cuối năm của các học sinh lớp $11A$ và $11B$ ở bảng sau:',
    diagramType: 'DE19_TABLE_P2_Q3',
    statements: [
      {
        key: 'a',
        text: 'Điểm trung bình của lớp $11A$ là $8,3$ (làm tròn đến hàng phần chục).',
        correct: true,
      },
      {
        key: 'b',
        text: 'Điểm trung bình của lớp $11A$ nhỏ hơn lớp $11B$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Phương sai của mẫu số liệu lớp $11B$ là $1,05$ (làm tròn đến hàng phần trăm).',
        correct: false,
      },
      {
        key: 'd',
        text: 'Nhà trường chọn ngẫu nhiên từ mỗi lớp một học sinh để tham gia diễn đàn học tập. Xác suất để học sinh lớp $11B$ được chọn có điểm trung bình thuộc nhóm cao hơn so với nhóm điểm của học sinh lớp $11A$ được chọn là $\\dfrac{58}{160}$.',
        correct: false,
      },
    ],
    explanation:
      'Cỡ mẫu mỗi lớp đều là $40$. Giá trị đại diện các nhóm: $5,5$; $6,5$; $7,5$; $8,5$; $9,5$.\n' +
      'a) Đúng. $\\bar{x}_{11A} = \\dfrac{1\\cdot 5,5 + 0\\cdot 6,5 + 11\\cdot 7,5 + 22\\cdot 8,5 + 6\\cdot 9,5}{40} = \\dfrac{332}{40} = 8,3$.\n' +
      'b) Sai. $\\bar{x}_{11B} = \\dfrac{0\\cdot 5,5 + 6\\cdot 6,5 + 8\\cdot 7,5 + 14\\cdot 8,5 + 12\\cdot 9,5}{40} = \\dfrac{332}{40} = 8,3 = \\bar{x}_{11A}$.\n' +
      'c) Sai. Phương sai của lớp $11B$: $s_{11B}^2 = \\dfrac{6(6,5 - 8,3)^2 + 8(7,5 - 8,3)^2 + 14(8,5 - 8,3)^2 + 12(9,5 - 8,3)^2}{40} = \\dfrac{42,4}{40} = 1,06 \\ne 1,05$.\n' +
      'd) Sai. Số cách chọn $1$ học sinh từ mỗi lớp là $40 \\cdot 40 = 1600$.\n' +
      'Số cặp thỏa mãn học sinh lớp $11B$ thuộc nhóm cao hơn học sinh lớp $11A$ là: $1\\cdot 40 + 0\\cdot 34 + 11\\cdot(14 + 12) + 22\\cdot 12 = 40 + 286 + 264 = 590$.\n' +
      'Xác suất đúng là $\\dfrac{590}{1600} = \\dfrac{59}{160} \\ne \\dfrac{58}{160}$.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong lăng trụ đứng tứ giác $ABCD.A_1B_1C_1D_1$, tất cả các cạnh đều bằng $2$, $\\angle BAD = 60^\\circ$. Điểm $P$ là trung điểm của $CC_1$, điểm $Q$ di động trong tứ giác $DCC_1D_1$ (kể cả biên).',
    diagramType: 'DE19_PRISM_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Khi điểm $Q$ di động trên đoạn thẳng $CD_1$, thể tích của tứ diện $A_1BPQ$ là một hằng số.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Nếu $AQ \\parallel (A_1BP)$ thì giá trị nhỏ nhất của $AQ$ là $\\sqrt{6}$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Nếu $M$ là tâm đường tròn ngoại tiếp tam giác $A_1BQ$ thì $\\overrightarrow{A_1B} \\cdot \\overrightarrow{A_1M}$ bằng $2$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Nếu $A_1Q = \\sqrt{7}$ thì độ dài quỹ tích của điểm $Q$ là $\\dfrac{2\\pi}{3}$.',
        correct: true,
      },
    ],
    explanation:
      'Chọn hệ trục tọa độ $Oxyz$ với $A(0; 0; 0)$, $B(2; 0; 0)$, $D(1; \\sqrt{3}; 0)$, $C(3; \\sqrt{3}; 0)$, $A_1(0; 0; 2)$, $D_1(1; \\sqrt{3}; 2)$, $C_1(3; \\sqrt{3}; 2)$, $P(3; \\sqrt{3}; 1)$.\n' +
      'a) Đúng. Ta có $\\overrightarrow{CD_1} = (-2; 0; 2) = -\\overrightarrow{A_1B} \\Rightarrow CD_1 \\parallel A_1B \\Rightarrow CD_1 \\parallel (A_1BP)$. Do đó $d(Q, (A_1BP))$ không đổi khi $Q \\in CD_1$, suy ra $V_{A_1BPQ}$ là hằng số.\n' +
      'b) Sai. Mặt phẳng $(A_1BP)$ có vectơ pháp tuyến $\\vec{n} = (\\sqrt{3}; -2; \\sqrt{3})$. Đặt $Q(x; \\sqrt{3}; z)$ với $x \\in [1; 3]$, $z \\in [0; 2]$.\n' +
      '$AQ \\parallel (A_1BP) \\Leftrightarrow \\overrightarrow{AQ} \\cdot \\vec{n} = 0 \\Leftrightarrow x + z = 2$. Khi đó $AQ^2 = x^2 + 3 + (2 - x)^2 = 2(x - 1)^2 + 5 \\ge 5$ (đạt tại $x = 1, z = 1$ là trung điểm $DD_1$). Vậy $\\min AQ = \\sqrt{5} \\ne \\sqrt{6}$.\n' +
      'c) Sai. Vì $M$ là tâm đường tròn ngoại tiếp $\\triangle A_1BQ$ nên hình chiếu của $M$ trên $A_1B$ là trung điểm của $A_1B$, do đó $\\overrightarrow{A_1B} \\cdot \\overrightarrow{A_1M} = \\dfrac{1}{2} A_1B^2 = \\dfrac{1}{2}(2^2 + 2^2) = 4 \\ne 2$.\n' +
      'd) Đúng. $A_1Q = \\sqrt{7} \\Leftrightarrow x^2 + 3 + (z - 2)^2 = 7 \\Leftrightarrow x^2 + (z - 2)^2 = 4$ với $x \\in [1; 3], z \\in [0; 2]$.\n' +
      'Quỹ tích của $Q$ là cung tròn tâm $H(0; \\sqrt{3}; 2)$, bán kính $r = 2$, ứng với góc ở tâm $\\arccos\\left(\\dfrac{1}{2}\\right) = \\dfrac{\\pi}{3}$, nên độ dài quỹ tích là $r \\cdot \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ có cạnh bằng $a$. Gọi $I$ là tâm của mặt bên $ADD\'A\'$ và $K$ là trung điểm của cạnh $CC\'$. Cho biết $\\overrightarrow{IB} \\cdot \\overrightarrow{AK} = na^2$, ($n \\in \\mathbb{R}$). Giá trị của $n$ bằng bao nhiêu?',
    correctAnswer: '0,25',
    explanation:
      'Chọn hệ trục $Oxyz$ với $A(0; 0; 0)$, $B(a; 0; 0)$, $D(0; a; 0)$, $A\'(0; 0; a)$.\n' +
      'Khi đó $I\\left(0; \\dfrac{a}{2}; \\dfrac{a}{2}\\right)$ và $K\\left(a; a; \\dfrac{a}{2}\\right)$.\n' +
      'Suy ra $\\overrightarrow{IB} = \\left(a; -\\dfrac{a}{2}; -\\dfrac{a}{2}\\right)$ và $\\overrightarrow{AK} = \\left(a; a; \\dfrac{a}{2}\\right)$.\n' +
      'Tích vô hướng: $\\overrightarrow{IB} \\cdot \\overrightarrow{AK} = a^2 - \\dfrac{a^2}{2} - \\dfrac{a^2}{4} = \\dfrac{1}{4}a^2 = 0,25a^2$. Vậy $n = 0,25$.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Như hình vẽ, từ gốc tọa độ $O$ trên mặt phẳng tọa độ, hai điểm $P, Q$ đồng thời bắt đầu chuyển động, lần lượt trên trục $Ox$ và trục $Oy$.\n' +
      'Điểm $P$ chuyển động theo chiều dương của trục $Ox$ với tốc độ $2$ đơn vị/giây, điểm $Q$ chuyển động theo chiều dương của trục $Oy$ với tốc độ $1$ đơn vị/giây.\n' +
      'Gọi $R$ là giao điểm của đoạn thẳng $PQ$ với đường thẳng $y = 2x$. Hãy tìm tốc độ biến thiên của độ dài đoạn thẳng $OR$.',
    diagramType: 'DE19_MOTION_P3_Q2',
    correctAnswer: '0,89',
    explanation:
      'Tại thời điểm $t > 0$ (giây), tọa độ hai điểm là $P(2t; 0)$ và $Q(0; t)$.\n' +
      'Phương trình đoạn thẳng $PQ$: $\\dfrac{x}{2t} + \\dfrac{y}{t} = 1 \\Leftrightarrow x + 2y = 2t$.\n' +
      'Giao điểm $R$ của $PQ$ với $y = 2x$ thỏa mãn $x + 4x = 2t \\Leftrightarrow x = \\dfrac{2t}{5}$, $y = \\dfrac{4t}{5}$.\n' +
      'Độ dài đoạn thẳng $OR(t) = \\sqrt{\\left(\\dfrac{2t}{5}\\right)^2 + \\left(\\dfrac{4t}{5}\\right)^2} = \\dfrac{2\\sqrt{5}}{5}t$.\n' +
      'Vậy tốc độ biến thiên của độ dài đoạn thẳng $OR$ là $(OR)\'(t) = \\dfrac{2\\sqrt{5}}{5} \\approx 0,89$ (đơn vị/giây).',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Cho một hình chóp tứ giác đều có cạnh bên bằng $l$, tất cả các đỉnh của hình chóp đều nằm trên cùng một mặt cầu. Biết thể tích của mặt cầu bằng $36\\pi$ và $3 \\le l \\le 3\\sqrt{3}$.\n' +
      'Khi đó, miền giá trị của thể tích hình chóp tứ giác đều là____',
    correctAnswer: '[27/4; 64/3]',
    explanation:
      'Mặt cầu có thể tích $\\dfrac{4}{3}\\pi R^3 = 36\\pi \\Rightarrow R = 3$.\n' +
      'Gọi $h$ là chiều cao hình chóp tứ giác đều và $r$ là bán kính đường tròn ngoại tiếp đáy. Ta có $l^2 = 2Rh = 6h \\Rightarrow h = \\dfrac{l^2}{6}$ và $r^2 = l^2 - h^2 = l^2 - \\dfrac{l^4}{36}$.\n' +
      'Diện tích đáy hình vuông là $S = 2r^2 = 2\\left(l^2 - \\dfrac{l^4}{36}\\right)$.\n' +
      'Thể tích hình chóp: $V = \\dfrac{1}{3}Sh = \\dfrac{1}{9}\\left(u^2 - \\dfrac{u^3}{36}\\right)$ với $u = l^2 \\in [9; 27]$.\n' +
      'Đạo hàm $V\'(u) = \\dfrac{u}{9}\\left(2 - \\dfrac{u}{12}\\right) = 0 \\Leftrightarrow u = 24 \\in [9; 27]$.\n' +
      'Tính các giá trị: $V(9) = \\dfrac{27}{4} = 6,75$; $V(24) = \\dfrac{64}{3} \\approx 21,33$; $V(27) = \\dfrac{81}{4} = 20,25$.\n' +
      'Vậy miền giá trị của thể tích hình chóp là $\\left[\\dfrac{27}{4}; \\dfrac{64}{3}\\right]$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Có một bình đựng dầu, coi thân bình là một hình trụ, vòi bình là một đoạn thẳng và bỏ qua thể tích của vòi. Đường kính đáy bình là $6,4\\text{ cm}$, chiều cao thân bình là $16\\text{ cm}$, độ cao của mặt dầu trong bình là $12,1\\text{ cm}$, chiều dài vòi bình là $13,4\\text{ cm}$, góc giữa vòi bình và thân bình bằng $30^\\circ$, điểm thấp nhất của vòi cách đáy bình $3\\text{ cm}$.\n' +
      'Cần nghiêng thân bình về phía vòi ít nhất ______ độ để dầu có thể chảy ra. (Làm tròn kết quả đến hàng phần mười.)',
    diagramType: 'DE19_OIL_CAN_P3_Q4',
    correctAnswer: '14,2',
    explanation:
      'Xét mặt cắt dọc qua trục bình và vòi bình trong hệ tọa độ $Oxy$ gắn với bình (gốc $O$ ở mép trái đáy bình, trục $Ox$ dọc theo đáy, trục $Oy$ dọc theo thành trái).\n' +
      '• Tâm mặt thoáng dầu khi bình đứng yên là $M(3,2; 12,1)$. Khi nghiêng bình một góc $\\theta$ (mặt dầu chưa chạm đáy hay miệng bình), mặt thoáng luôn đi qua tâm $M(3,2; 12,1)$.\n' +
      '• Chân vòi bình ở điểm $A(6,4; 3)$; vì vòi dài $13,4\\text{ cm}$ hợp với thân bình góc $30^\\circ$ nên đầu vòi có tọa độ:\n' +
      '$T\\left(6,4 + 13,4\\sin 30^\\circ;\\ 3 + 13,4\\cos 30^\\circ\\right) = \\left(13,1;\\ 3 + 6,7\\sqrt{3}\\right) \\approx (13,1;\\ 14,605)$.\n' +
      '• Theo nguyên tắc bình thông nhau, dầu bắt đầu chảy ra khỏi vòi khi mặt phẳng ngang đi qua $M$ chạm đúng đầu vòi $T$, tức góc nghiêng $\\theta$ thỏa mãn:\n' +
      '$\\tan\\theta = \\dfrac{y_T - y_M}{x_T - x_M} = \\dfrac{6,7\\sqrt{3} - 9,1}{13,1 - 3,2} = \\dfrac{6,7\\sqrt{3} - 9,1}{9,9} \\approx 0,2530 \\Rightarrow \\theta \\approx 14,2^\\circ$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Như hình vẽ, có một hình gồm một tam giác đều và ba hình vuông.\n' +
      'Chọn $4$ số trong các số $1, 2, 3, 4, 5, 6$, cho phép lặp, rồi viết mỗi số vào bên trong một trong $4$ đa giác đều. Hỏi có bao nhiêu cách điền thỏa mãn các điều kiện sau:\n' +
      'a) Các số được viết trong ba hình vuông đều nhỏ hơn số được viết trong tam giác đều.\n' +
      'b) Hai hình vuông có chung một cạnh được viết hai số khác nhau.',
    diagramType: 'DE19_POLYGONS_P3_Q5',
    correctAnswer: '130',
    explanation:
      'Gọi số viết trong tam giác đều là $k \\in \\{1; 2; 3; 4; 5; 6\\}$.\n' +
      'Theo điều kiện a), ba hình vuông chỉ được điền các số thuộc tập $\\{1; 2; \\dots; k - 1\\}$ (có $k - 1$ số).\n' +
      'Theo điều kiện b), hình vuông ở giữa khác hai hình vuông hai bên:\n' +
      '• Chọn số cho hình vuông ở giữa: có $k - 1$ cách.\n' +
      '• Chọn số cho hình vuông bên trái (khác ô giữa): có $k - 2$ cách.\n' +
      '• Chọn số cho hình vuông bên phải (khác ô giữa): có $k - 2$ cách.\n' +
      'Suy ra với mỗi $k \\ge 3$, có $(k - 1)(k - 2)^2$ cách điền (với $k = 1, 2$ có $0$ cách).\n' +
      'Tổng số cách điền thỏa mãn là:\n' +
      '$2\\cdot 1^2 + 3\\cdot 2^2 + 4\\cdot 3^2 + 5\\cdot 4^2 = 2 + 12 + 36 + 80 = 130$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Cho tập hợp $S = \\{1; 2; 3; \\dots; 15\\}$.\n' +
      'Trong một cuộc thi giải mật mã, ban tổ chức đưa ra sơ đồ tam giác $ABC$ có trọng tâm $O$; gọi $M, N, P$ lần lượt là trung điểm các cạnh $BC, CA, AB$. Người chơi cần chọn ra bảy số phân biệt từ tập $S$ và xếp mỗi số vào một vị trí trong bảy vị trí $A, B, C, M, N, P, O$. Mật mã được giải thành công nếu cả ba bộ số ở các vị trí $(A, O, M)$, $(B, O, N)$, $(C, O, P)$ theo đúng thứ tự đó, đều lập thành một cấp số cộng.\n' +
      'Bạn Đạt chọn ngẫu nhiên $7$ số từ $S$ rồi xếp ngẫu nhiên vào $7$ vị trí nêu trên. Gọi $a$ là xác suất để Đạt giải được mật mã. Tính giá trị của $P = \\dfrac{1}{a}$.',
    diagramType: 'DE19_TRIANGLE_P3_Q6',
    correctAnswer: '6435',
    explanation:
      'Số phần tử không gian mẫu (chọn $7$ số phân biệt từ $15$ số và xếp vào $7$ vị trí) là $n(\\Omega) = A_{15}^7 = 32\\,432\\,400$.\n' +
      'Để $(A, O, M)$, $(B, O, N)$, $(C, O, P)$ đều là cấp số cộng, cần có $A + M = B + N = C + P = 2O$, tức mỗi cặp $\\{A, M\\}$, $\\{B, N\\}$, $\\{C, P\\}$ có dạng $\\{O - d; O + d\\}$ với $1 \\le d \\le k$, trong đó $k = \\min(O - 1, 15 - O)$.\n' +
      'Điều kiện để tồn tại ít nhất $3$ cặp phân biệt là $k \\ge 3 \\Leftrightarrow O \\in \\{4; 5; 6; 7; 8; 9; 10; 11; 12\\}$.\n' +
      'Với mỗi giá trị $O$ có $k$ cặp đối xứng, số cách chọn $3$ cặp có thứ tự cho $(A,M), (B,N), (C,P)$ và chọn $2$ cách xếp trong từng cặp là $2^3 \\cdot A_k^3 = 8k(k - 1)(k - 2)$.\n' +
      'Tương ứng $k$ nhận các giá trị $3, 4, 5, 6, 7, 6, 5, 4, 3$:\n' +
      '$n(A) = 8 \\cdot [2(3\\cdot 2\\cdot 1 + 4\\cdot 3\\cdot 2 + 5\\cdot 4\\cdot 3 + 6\\cdot 5\\cdot 4) + 7\\cdot 6\\cdot 5] = 8 \\cdot [2(6 + 24 + 60 + 120) + 210] = 8 \\cdot 630 = 5040$.\n' +
      'Suy ra $P = \\dfrac{1}{a} = \\dfrac{A_{15}^7}{5040} = \\dfrac{32\\,432\\,400}{5040} = 6435$.',
  },
];
