import { Question } from '../types';

export const QUESTIONS_DE27: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Thống kê số phút học bài ở nhà buổi tối của $100$ học sinh ta có bảng phân bố tần số ghép nhóm như sau:\nSố học sinh có thời gian học ít hơn $90$ phút trong số học sinh trên là',
    diagramType: 'DE27_TABLE_P1_Q1',
    options: [
      { key: 'A', text: '$15$.' },
      { key: 'B', text: '$33$.' },
      { key: 'C', text: '$67$.' },
      { key: 'D', text: '$18$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Số học sinh có thời gian học ít hơn $90$ phút thuộc hai nhóm $[30; 60)$ và $[60; 90)$, nên số học sinh là $18 + 15 = 33$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ tọa độ $(Oxyz)$, cho điểm $A(1; 2; -1)$. Tọa độ hình chiếu vuông góc của $A$ trên mặt phẳng $(Oyz)$ là',
    options: [
      { key: 'A', text: '$(0; 2; -1)$.' },
      { key: 'B', text: '$(1; 0; 0)$.' },
      { key: 'C', text: '$(1; 2; 0)$.' },
      { key: 'D', text: '$(1; 0; -1)$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Hình chiếu vuông góc của điểm $A(1; 2; -1)$ lên mặt phẳng $(Oyz)$ giữ nguyên tung độ và cao độ, hoành độ bằng $0$, tức là $(0; 2; -1)$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Gọi $M, m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x) = x^4 - 2x^2 - 1$ trên đoạn $[-1; 2]$. Giá trị của biểu thức $M + 3m$ bằng',
    options: [
      { key: 'A', text: '$1$.' },
      { key: 'B', text: '$5$.' },
      { key: 'C', text: '$6$.' },
      { key: 'D', text: '$4$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ta có $f\'(x) = 4x^3 - 4x = 0 \\Leftrightarrow x \\in \\{-1; 0; 1\\}$.\n' +
      'Tính giá trị tại các điểm trên đoạn $[-1; 2]$: $f(-1) = -2$, $f(0) = -1$, $f(1) = -2$, $f(2) = 7$.\n' +
      'Vậy $M = 7$, $m = -2$, suy ra $M + 3m = 7 + 3(-2) = 1$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ thỏa mãn $f(x) = f\'(0)x^2 + f(1)x + 2$. Tính $f\'(1)$.',
    options: [
      { key: 'A', text: '$-8$.' },
      { key: 'B', text: '$-6$.' },
      { key: 'C', text: '$-5$.' },
      { key: 'D', text: '$-4$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Đặt $a = f\'(0)$ và $b = f(1)$. Khi đó $f(x) = ax^2 + bx + 2 \\Rightarrow f\'(x) = 2ax + b$.\n' +
      'Suy ra $a = f\'(0) = b$ và $b = f(1) = a + b + 2 \\Rightarrow a = -2$, do đó $b = -2$.\n' +
      'Vậy $f\'(1) = 2a + b = 2(-2) + (-2) = -6$.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Đường tiệm cận xiên của đồ thị hàm số $y = 2x - 1 + \\dfrac{1}{x}$ có phương trình là:',
    options: [
      { key: 'A', text: '$y = 1 - 2x$.' },
      { key: 'B', text: '$y = 2x$.' },
      { key: 'C', text: '$y = 2x - 1$.' },
      { key: 'D', text: '$y = -2x$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ta có $\\lim_{x \\to \\pm\\infty} [y - (2x - 1)] = \\lim_{x \\to \\pm\\infty} \\dfrac{1}{x} = 0$.\n' +
      'Vậy đường tiệm cận xiên của đồ thị hàm số là $y = 2x - 1$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Hàm số nào dưới đây có đồ thị như hình vẽ sau?',
    diagramType: 'DE27_GRAPH_P1_Q6',
    options: [
      { key: 'A', text: '$y = \\dfrac{x}{x + 1}$.' },
      { key: 'B', text: '$y = -\\dfrac{x}{x - 1}$.' },
      { key: 'C', text: '$y = -\\dfrac{x}{x + 1}$.' },
      { key: 'D', text: '$y = \\dfrac{x}{x - 1}$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Đồ thị có đường tiệm cận đứng $x = 1$ (loại A, C) và đường tiệm cận ngang $y = 1$ (loại B).\n' +
      'Vậy hàm số cần tìm là $y = \\dfrac{x}{x - 1}$.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong cấp số cộng $(a_n)$, có $a_3 = 7$, $a_8 = 17$, thì tổng $10$ số hạng đầu của $(a_n)$ là',
    options: [
      { key: 'A', text: '$110$.' },
      { key: 'B', text: '$120$.' },
      { key: 'C', text: '$220$.' },
      { key: 'D', text: '$240$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $S_{10} = \\dfrac{10(a_1 + a_{10})}{2} = 5(a_3 + a_8) = 5(7 + 17) = 120$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Biết bán kính mặt đáy của một hình nón bằng $1$, độ dài đường sinh bằng $3$, thì thể tích của hình nón đó là',
    options: [
      { key: 'A', text: '$\\dfrac{\\pi}{3}$.' },
      { key: 'B', text: '$\\dfrac{2\\pi}{3}$.' },
      { key: 'C', text: '$\\dfrac{2\\sqrt{2}\\pi}{3}$.' },
      { key: 'D', text: '$\\dfrac{4\\pi}{3}$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Chiều cao của hình nón là $h = \\sqrt{l^2 - r^2} = \\sqrt{3^2 - 1^2} = 2\\sqrt{2}$.\n' +
      'Thể tích hình nón là $V = \\dfrac{1}{3}\\pi r^2 h = \\dfrac{1}{3}\\pi \\cdot 1^2 \\cdot 2\\sqrt{2} = \\dfrac{2\\sqrt{2}\\pi}{3}$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Nếu hàm số $f(x) = (1 - 3x)^5$, thì $\\lim_{x \\to 0} \\dfrac{f(1 + x) + 32}{x} =$',
    options: [
      { key: 'A', text: '$80$.' },
      { key: 'B', text: '$-80$.' },
      { key: 'C', text: '$240$.' },
      { key: 'D', text: '$-240$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Ta có $f(1) = (1 - 3)^5 = -32$ và $f\'(x) = -15(1 - 3x)^4$.\n' +
      'Do đó $\\lim_{x \\to 0} \\dfrac{f(1 + x) + 32}{x} = \\lim_{x \\to 0} \\dfrac{f(1 + x) - f(1)}{x} = f\'(1) = -15 \\cdot (-2)^4 = -240$.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ tọa độ $Oxyz$, cho tam giác $ABC$ có $A(1; 1; 1)$ và $\\overrightarrow{AB} + \\overrightarrow{AC} = (4; 0; -6)$. Tọa độ trung điểm $M$ của $BC$ là',
    options: [
      { key: 'A', text: '$(5; 1; -5)$.' },
      { key: 'B', text: '$(3; -1; -7)$.' },
      { key: 'C', text: '$(1; -1; -4)$.' },
      { key: 'D', text: '$(3; 1; -2)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Vì $M$ là trung điểm của $BC$ nên $\\overrightarrow{AM} = \\dfrac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC}) = (2; 0; -3)$.\n' +
      'Suy ra $M = (1 + 2; 1 + 0; 1 - 3) = (3; 1; -2)$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho $A$ và $B$ là hai biến cố độc lập. Biết xác suất của biến cố $A$ là $0,4$; xác suất của biến cố $B$ là $0,3$. Xác suất của biến cố $A \\cup B$ là',
    options: [
      { key: 'A', text: '$0,12$.' },
      { key: 'B', text: '$0,58$.' },
      { key: 'C', text: '$0,7$.' },
      { key: 'D', text: '$0,82$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Do $A, B$ độc lập nên $P(A \\cap B) = P(A) \\cdot P(B) = 0,4 \\cdot 0,3 = 0,12$.\n' +
      'Suy ra $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0,4 + 0,3 - 0,12 = 0,58$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho các tiêu điểm trái, phải của elip $(C): \\dfrac{x^2}{16} + \\dfrac{y^2}{b^2} = 1$ ($b > 0$) lần lượt là $F_1, F_2$, điểm $O$ là gốc tọa độ, điểm $P$ là một điểm trên elip $(C)$, điểm $Q$ là trung điểm của $PF_2$. Nếu chu vi của $\\Delta QOF_2$ bằng $6$, thì tâm sai của elip $(C)$ là',
    diagramType: 'DE27_ELLIPSE_P1_Q12',
    options: [
      { key: 'A', text: '$\\dfrac{1}{4}$.' },
      { key: 'B', text: '$\\dfrac{1}{2}$.' },
      { key: 'C', text: '$\\dfrac{3}{4}$.' },
      { key: 'D', text: '$\\dfrac{3}{8}$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Vì $O$ là trung điểm của $F_1F_2$ và $Q$ là trung điểm của $PF_2$ nên $OQ$ là đường trung bình của $\\Delta PF_1F_2$, suy ra chu vi $\\Delta QOF_2$ bằng một nửa chu vi $\\Delta PF_1F_2$.\n' +
      'Do đó chu vi $\\Delta PF_1F_2$ bằng $12$, tức là $PF_1 + PF_2 + F_1F_2 = 2a + 2c = 12 \\Rightarrow a + c = 6$.\n' +
      'Từ phương trình elip ta có $a = 4 \\Rightarrow c = 2$. Vậy tâm sai của elip là $e = \\dfrac{c}{a} = \\dfrac{2}{4} = \\dfrac{1}{2}$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Chiều cao (cm) của các em học sinh lớp $12\\text{A}1$ được thống kê theo bảng tần số ghép nhóm như sau:',
    diagramType: 'DE27_TABLE_P2_Q1',
    statements: [
      {
        key: 'a',
        text: 'Lớp có ít nhất $11$ học sinh có chiều cao lớn hơn chiều cao trung bình của lớp.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Chiều cao trung bình của lớp $12\\text{A}1$ là $164\\text{ (cm)}$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Khoảng biến thiên mẫu số liệu trên là $50$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Chọn ngẫu nhiên $5$ học sinh của lớp tham gia đội tình nguyện. Xác suất để chọn được “$5$ học sinh có chiều cao lớn hơn hoặc bằng $170\\text{ (cm)}$” là $\\dfrac{11}{38}$.',
        correct: false,
      },
    ],
    explanation:
      'Cỡ mẫu là $n = 1 + 8 + 18 + 10 + 1 = 38$. Giá trị đại diện của các nhóm lần lượt là $145; 155; 165; 175; 185$.\n' +
      'Chiều cao trung bình: $\\bar{x} = \\dfrac{145 \\cdot 1 + 155 \\cdot 8 + 165 \\cdot 18 + 175 \\cdot 10 + 185 \\cdot 1}{38} = \\dfrac{6290}{38} \\approx 165,5\\text{ (cm)}$.\n' +
      '• a) Đúng: Vì $\\bar{x} \\approx 165,5 \\in [160; 170)$ nên toàn bộ $10 + 1 = 11$ học sinh thuộc hai nhóm $[170; 180)$ và $[180; 190)$ đều cao hơn $\\bar{x}$. Vậy có ít nhất $11$ học sinh.\n' +
      '• b) Sai: Chiều cao trung bình xấp xỉ $165,5\\text{ cm}$, không phải $164\\text{ cm}$.\n' +
      '• c) Đúng: Khoảng biến thiên là $190 - 140 = 50$.\n' +
      '• d) Sai: Có $11$ học sinh cao từ $170\\text{ cm}$ trở lên, nên xác suất chọn được $5$ học sinh thỏa mãn là $\\dfrac{C_{11}^5}{C_{38}^5} = \\dfrac{11}{11951} \\ne \\dfrac{11}{38}$.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong không gian với hệ trục tọa độ $Oxyz$, cho ba điểm $A(5; -5; 12)$, $B(5; 5; 12)$, $C(-5; 5; 12)$.\n' +
      'Ba điểm $A, B, C$ là ba đỉnh liên tiếp của hình vuông $ABCD$. Xét lưỡng chóp $S.ABCD.T$, trong đó $T$ trùng với gốc tọa độ $O$, điểm $S$ thuộc trục $Oz$ và hai khối chóp $S.ABCD$, $T.ABCD$ có cùng chiều cao.',
    diagramType: 'DE27_BIPYRAMID_P2_Q2',
    statements: [
      {
        key: 'a',
        text: 'Tam giác $ABC$ vuông cân tại $B$ và cạnh hình vuông $ABCD$ bằng $10$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Đỉnh thứ tư của hình vuông là $D(-5; -5; 12)$ và $S(0; 0; 24)$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Diện tích tam giác $BCT$ bằng $60$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Góc giữa mặt bên $BCT$ và mặt phẳng đáy $ABCD$ xấp xỉ bằng $67,4^\\circ$.',
        correct: true,
      },
    ],
    explanation:
      '• a) Đúng: $\\overrightarrow{AB} = (0; 10; 0)$ và $\\overrightarrow{BC} = (-10; 0; 0)$, suy ra $AB = BC = 10$ và $\\overrightarrow{AB} \\cdot \\overrightarrow{BC} = 0$, nên $\\Delta ABC$ vuông cân tại $B$ và cạnh hình vuông bằng $10$.\n' +
      '• b) Đúng: $\\overrightarrow{AD} = \\overrightarrow{BC} = (-10; 0; 0) \\Rightarrow D(-5; -5; 12)$. Mặt phẳng $(ABCD)$ có phương trình $z = 12$, nên chiều cao của $T.ABCD$ là $12$. Vì $S \\in Oz$ và hai chóp cùng chiều cao nên $S(0; 0; 24)$.\n' +
      '• c) Sai: Gọi $M(0; 5; 12)$ là trung điểm $BC$. Tam giác $BCT$ cân tại $T$ nên $TM \\perp BC$ và $TM = \\sqrt{0^2 + 5^2 + 12^2} = 13$. Do đó $S_{BCT} = \\dfrac{1}{2} \\cdot 10 \\cdot 13 = 65 \\ne 60$.\n' +
      '• d) Đúng: Ta có $\\overrightarrow{MT} = (0; -5; -12)$ và $\\overrightarrow{BA} = (0; -10; 0)$ cùng vuông góc với giao tuyến $BC$. Góc $\\alpha$ giữa $(BCT)$ và $(ABCD)$ thỏa $\\cos\\alpha = \\dfrac{|\\overrightarrow{MT} \\cdot \\overrightarrow{BA}|}{|\\overrightarrow{MT}| \\cdot |\\overrightarrow{BA}|} = \\dfrac{50}{13 \\cdot 10} = \\dfrac{5}{13} \\Rightarrow \\alpha \\approx 67,4^\\circ$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Cho hàm số $y = f(x) = \\dfrac{ax^2 + bx + 1}{cx + d}$ đạt cực đại tại $x = 0$ và có đồ thị như hình vẽ sau:',
    diagramType: 'DE27_GRAPH_P2_Q3',
    statements: [
      {
        key: 'a',
        text: 'Giá trị của biểu thức $a + b + c + d = 0$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Hàm số đồng biến trên $(-1; 0)$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Gọi $A, B$ là các điểm cực trị của đồ thị hàm số; $M$ là điểm di động trên trục $Ox$ sao cho góc $\\widehat{AMB}$ không tù. Giá trị nhỏ nhất của hoành độ điểm $M$ là $3$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Đường thẳng đi qua hai điểm cực trị của hàm số có phương trình: $y = x - 1$.',
        correct: false,
      },
    ],
    explanation:
      '• a) Đúng: Đồ thị có tiệm cận đứng $x = 1$ và cắt trục tung tại $(0; -1)$ nên $c + d = 0$ và $\\dfrac{1}{d} = -1 \\Rightarrow d = -1, c = 1$. Khi đó $y = ax + (b + a) + \\dfrac{a + b + 1}{x - 1}$. Tiệm cận xiên là $y = x \\Rightarrow a = 1$ và $a + b = 0 \\Rightarrow b = -1$. Vậy $a + b + c + d = 1 - 1 + 1 - 1 = 0$.\n' +
      '• b) Đúng: Quan sát đồ thị trên $(-1; 0)$, đường cong đi lên nên hàm số đồng biến trên $(-1; 0)$.\n' +
      '• c) Sai: Ta có $f(x) = x + \\dfrac{1}{x - 1} \\Rightarrow f\'(x) = 1 - \\dfrac{1}{(x - 1)^2} = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$, suy ra $A(0; -1)$ và $B(2; 3)$. Với $M(t; 0) \\in Ox$, góc $\\widehat{AMB}$ không tù $\\Leftrightarrow \\overrightarrow{MA} \\cdot \\overrightarrow{MB} \\ge 0 \\Leftrightarrow -t(2 - t) - 3 \\ge 0 \\Leftrightarrow t^2 - 2t - 3 \\ge 0 \\Leftrightarrow t \\le -1$ hoặc $t \\ge 3$, nên hoành độ của $M$ không có giá trị nhỏ nhất.\n' +
      '• d) Sai: Đường thẳng đi qua $A(0; -1)$ và $B(2; 3)$ có phương trình $y = 2x - 1$, không phải $y = x - 1$.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText: 'Cho hàm số $f(x) = \\ln|x + 1| + \\ln|x - 1|$, khi đó',
    statements: [
      {
        key: 'a',
        text: '$f(x)$ là hàm số lẻ.',
        correct: false,
      },
      {
        key: 'b',
        text: '$f\'(0) = 0$.',
        correct: true,
      },
      {
        key: 'c',
        text: '$f(x)$ đồng biến trên khoảng $(1; +\\infty)$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Giá trị lớn nhất của $f(x)$ trên khoảng $(-1; 1)$ bằng $0$.',
        correct: true,
      },
    ],
    explanation:
      'Tập xác định: $D = \\mathbb{R} \\setminus \\{-1; 1\\}$ đối xứng qua gốc tọa độ.\n' +
      '• a) Sai: $f(-x) = \\ln|-x + 1| + \\ln|-x - 1| = \\ln|x - 1| + \\ln|x + 1| = f(x)$, nên $f(x)$ là hàm số chẵn.\n' +
      '• b) Đúng: Với $-1 < x < 1$, $f(x) = \\ln(x + 1) + \\ln(1 - x) \\Rightarrow f\'(x) = \\dfrac{1}{x + 1} - \\dfrac{1}{1 - x} = \\dfrac{2x}{x^2 - 1} \\Rightarrow f\'(0) = 0$.\n' +
      '• c) Đúng: Với $x > 1$, $f(x) = \\ln(x + 1) + \\ln(x - 1) \\Rightarrow f\'(x) = \\dfrac{1}{x + 1} + \\dfrac{1}{x - 1} = \\dfrac{2x}{x^2 - 1} > 0$, nên hàm số đồng biến trên $(1; +\\infty)$.\n' +
      '• d) Đúng: Trên $(-1; 1)$, $f\'(x) = \\dfrac{2x}{x^2 - 1}$ dương trên $(-1; 0)$ và âm trên $(0; 1)$, nên $f(x)$ đạt giá trị lớn nhất tại $x = 0$ bằng $f(0) = 0$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Như hình vẽ, trong hình hộp $ABCD - A\'B\'C\'D\'$ có tất cả các cạnh đều bằng $2$, $\\angle A\'AB = \\angle A\'AD = \\angle BAD = 60^\\circ$, điểm $M$ là giao điểm của $BC\'$ và $B\'C$, tính $AM^2$.',
    diagramType: 'DE27_PARALLELEPIPED_P3_Q1',
    correctAnswer: '11',
    explanation:
      'Vì $M$ là trung điểm của $BC\'$ nên $\\overrightarrow{AM} = \\overrightarrow{AB} + \\overrightarrow{BM} = \\overrightarrow{AB} + \\dfrac{1}{2}(\\overrightarrow{BC} + \\overrightarrow{BB\'}) = \\overrightarrow{AB} + \\dfrac{1}{2}\\overrightarrow{AD} + \\dfrac{1}{2}\\overrightarrow{AA\'}$.\n' +
      'Bình phương hai vế:\n' +
      '$AM^2 = AB^2 + \\dfrac{1}{4}AD^2 + \\dfrac{1}{4}AA\'^2 + \\overrightarrow{AB}\\cdot\\overrightarrow{AD} + \\overrightarrow{AB}\\cdot\\overrightarrow{AA\'} + \\dfrac{1}{2}\\overrightarrow{AD}\\cdot\\overrightarrow{AA\'}$.\n' +
      'Do các cạnh bằng $2$ và các góc bằng $60^\\circ$ nên mỗi tích vô hướng bằng $2 \\cdot 2 \\cdot \\dfrac{1}{2} = 2$.\n' +
      'Vậy $AM^2 = 4 + 1 + 1 + 2 + 2 + 1 = 11$.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Một bình thủy tinh kín có dạng tứ diện đều cạnh bằng $6$ (bỏ qua độ dày của thành bình), bên trong chứa một lượng nhỏ chất lỏng. Như hình vẽ, khi nghiêng bình đến một vị trí nào đó, mặt thoáng của chất lỏng cắt ba cạnh cùng đi qua một đỉnh; khoảng cách từ ba giao điểm đó đến đỉnh này lần lượt là $2, 3, 4$.\n' +
      'Nếu đặt bình trên một mặt bàn nằm ngang sao cho một mặt của tứ diện áp sát mặt bàn thì độ cao của mặt thoáng chất lỏng so với mặt bàn bằng bao nhiêu? (Không làm tròn các phép tính trung gian và làm tròn kết quả cuối cùng đến hàng phần trăm)',
    diagramType: 'DE27_TETRA_LIQUID_P3_Q2',
    correctAnswer: '0,19',
    explanation:
      'Gọi thể tích tứ diện đều cạnh $6$ là $V$, thể tích chất lỏng là $V_1$, chiều cao tứ diện đều là $h_0$ và chiều cao mực chất lỏng khi đặt nằm ngang là $h$.\n' +
      'Theo công thức tỉ số thể tích: $\\dfrac{V_1}{V} = \\dfrac{2 \\cdot 3 \\cdot 4}{6 \\cdot 6 \\cdot 6} = \\dfrac{1}{9}$.\n' +
      'Chiều cao tứ diện đều cạnh $6$ là $h_0 = 6\\sqrt{\\dfrac{2}{3}} = 2\\sqrt{6}$.\n' +
      'Khi đặt nằm ngang, phần không chứa chất lỏng phía trên là tứ diện đều đồng dạng với tứ diện ban đầu theo tỉ số $\\dfrac{h_0 - h}{h_0}$, nên:\n' +
      '$\\left(\\dfrac{h_0 - h}{h_0}\\right)^3 = 1 - \\dfrac{V_1}{V} = \\dfrac{8}{9} \\Rightarrow h = h_0\\left(1 - \\sqrt[3]{\\dfrac{8}{9}}\\right) = 2\\sqrt{6}\\left(1 - \\dfrac{2\\sqrt[3]{3}}{3}\\right) \\approx 0,19$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Một công viên thành phố có kế hoạch xây dựng một khu đa chức năng có dạng tam giác $ABC$ như hình vẽ, trong đó $AB = 140\\text{ m}$, $AC = 150\\text{ m}$ và $\\cos A = \\dfrac{3}{5}$.\n' +
      'Trên cạnh $AB$, công viên dự kiến bố trí một điểm nghỉ chân $D$ khác $A$ và $B$. Đồng thời, các đoạn $AD$, $CD$, $BD$ được xây dựng thành ba tuyến đường đi bộ thông minh AI có chức năng khác nhau, với chi phí xây dựng mỗi mét lần lượt là $0,1$ triệu đồng, $0,2$ triệu đồng và $0,3$ triệu đồng. Gọi $\\angle ADC = \\theta$, tổng chi phí xây dựng ba tuyến đường là $S$ (đơn vị: triệu đồng). Nếu $S$ không vượt quá $48$ triệu đồng, khi đó giá trị lớn nhất của $\\theta = \\gamma$. Tính $\\sin\\gamma$.',
    diagramType: 'DE27_PARK_P3_Q3',
    correctAnswer: '1',
    explanation:
      'Trong $\\Delta ABC$: $BC = \\sqrt{140^2 + 150^2 - 2 \\cdot 140 \\cdot 150 \\cdot \\dfrac{3}{5}} = 130\\text{ m}$, $\\cos B = \\dfrac{140^2 + 130^2 - 150^2}{2 \\cdot 140 \\cdot 130} = \\dfrac{5}{13} > 0$, $\\sin A = \\dfrac{4}{5}$.\n' +
      'Áp dụng định lý sin trong $\\Delta ACD$: $AD = \\dfrac{150\\sin(A + \\theta)}{\\sin\\theta}$ và $CD = \\dfrac{150\\sin A}{\\sin\\theta}$.\n' +
      'Ta có $BD = 140 - AD$, suy ra tổng chi phí:\n' +
      '$S = 0,1AD + 0,2CD + 0,3(140 - AD) = 42 + 30\\left(\\dfrac{\\sin A - \\sin(A + \\theta)}{\\sin\\theta}\\right) = 24\\left(1 + \\dfrac{1 - \\cos\\theta}{\\sin\\theta}\\right)$, với $\\theta \\in (B; \\pi - A)$.\n' +
      'Điều kiện $S \\le 48 \\Leftrightarrow \\dfrac{1 - \\cos\\theta}{\\sin\\theta} \\le 1 \\Leftrightarrow \\tan\\dfrac{\\theta}{2} \\le 1 \\Leftrightarrow \\theta \\le \\dfrac{\\pi}{2}$.\n' +
      'Vì $B < \\dfrac{\\pi}{2} < \\pi - A$ nên giá trị lớn nhất của $\\theta$ là $\\gamma = \\dfrac{\\pi}{2}$, suy ra $\\sin\\gamma = \\sin\\dfrac{\\pi}{2} = 1$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Đạt quên mật khẩu két sắt điện tử tại văn phòng. Bàn phím số gồm các phím từ $0$ đến $9$. Anh chỉ nhớ các thông tin sau về mã mở khóa:\n' +
      '- Mật khẩu là một dãy gồm $5$ chữ số $\\overline{a_1a_2a_3a_4a_5}$, với $a_i \\in \\{0, 1, 2, \\dots, 9\\}$.\n' +
      '- Tổng của $5$ chữ số bằng $18$, tức là $a_1 + a_2 + a_3 + a_4 + a_5 = 18$.\n' +
      '- Trong mật khẩu có đúng $2$ chữ số lẻ và $3$ chữ số chẵn.\n' +
      '- Chữ số đầu tiên $a_1$ là số lẻ và hai chữ số lẻ không đứng cạnh nhau.\n' +
      'Biết rằng các thông tin Đạt nhớ đều chính xác. Nếu Đạt chọn ngẫu nhiên đều một mật khẩu trong tất cả các mật khẩu thỏa mãn các điều kiện trên, gọi $P$ là xác suất để anh mở được két sắt ngay ở lần thử đầu tiên. Tính giá trị của $28800P$.',
    diagramType: 'DE27_KEYPAD_P3_Q4',
    correctAnswer: '30',
    explanation:
      'Vì $a_1$ lẻ và hai chữ số lẻ không đứng cạnh nhau nên chữ số lẻ thứ hai nằm ở vị trí $3, 4$ hoặc $5$ (có $3$ cách chọn vị trí).\n' +
      'Với mỗi cách chọn vị trí, viết hai chữ số lẻ là $2u_1 + 1, 2u_2 + 1$ và ba chữ số chẵn là $2v_1, 2v_2, 2v_3$ với $0 \\le u_1, u_2, v_1, v_2, v_3 \\le 4$.\n' +
      'Từ tổng bằng $18$ ta có $u_1 + u_2 + v_1 + v_2 + v_3 = 8$.\n' +
      'Số nghiệm nguyên không âm là $C_{12}^4 = 495$. Loại các nghiệm có $1$ biến $\\ge 5$: chọn biến đó có $5$ cách, số nghiệm ứng với mỗi cách là $C_7^4 = 35$ (không thể có $2$ biến $\\ge 5$ vì $5 + 5 > 8$).\n' +
      'Vậy với mỗi bố trí vị trí có $495 - 5 \\cdot 35 = 320$ cách chọn chữ số. Tổng số mật khẩu hợp lệ là $3 \\cdot 320 = 960$.\n' +
      'Suy ra $P = \\dfrac{1}{960} \\Rightarrow 28800P = \\dfrac{28800}{960} = 30$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Sử dụng một con xúc xắc để thực hiện phép thử sau.\n' +
      'Khi gieo xúc xắc một lần, nếu số chấm xuất hiện là $k$ thì:\n' +
      '- Nếu $k \\le 4$, nhận được $k$ điểm.\n' +
      '- Nếu $k \\ge 5$, nhận được $1$ điểm.\n' +
      'Lặp lại phép thử này $6$ lần. Biết rằng tổng số điểm nhận được là $10$ và các lần nhận được $1$ điểm không xảy ra liên tiếp. Hãy tìm số trường hợp có thể xảy ra.',
    correctAnswer: '414',
    explanation:
      'Gọi $n$ là số lần nhận được $1$ điểm (ứng với các mặt $1, 5, 6$ nên có $3$ khả năng cho mỗi lần; còn mỗi mức điểm $2, 3, 4$ chỉ có đúng $1$ mặt tương ứng).\n' +
      '• Tổng điểm: $10 \\ge n + 2(6 - n) = 12 - n \\Rightarrow n \\ge 2$.\n' +
      '• Vì $n$ lần nhận $1$ điểm trong $6$ lượt không kề nhau nên $n \\le 3$. Vậy $n \\in \\{2; 3\\}$.\n' +
      '• Trường hợp $n = 2$: số cách chọn $2$ vị trí không kề nhau là $C_5^2 = 10$; $4$ lượt còn lại có tổng điểm $8$ nên cả $4$ lượt đều phải được $2$ điểm ($1$ cách). Số trường hợp: $10 \\cdot 3^2 = 90$.\n' +
      '• Trường hợp $n = 3$: số cách chọn $3$ vị trí đôi một không kề nhau là $C_4^3 = 4$; $3$ lượt còn lại có tổng điểm $7$ nên bộ điểm là $(2, 2, 3)$ với $3$ cách xếp. Số trường hợp: $4 \\cdot 3 \\cdot 3^3 = 324$.\n' +
      'Tổng số trường hợp thỏa mãn là $90 + 324 = 414$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Trên mặt phẳng tọa độ, cho hai điểm $A(1; 0)$, $B(-1; 0)$ và số thực $t > 0$.\n' +
      'Tập hợp các điểm $P(x_1; y_1)$ thỏa mãn đồng thời các điều kiện sau tạo thành một đường cong:\n' +
      'i) $-1 < x_1 < 1$, $y_1 > 0$.\n' +
      'ii) Gọi $\\alpha, \\beta$ lần lượt là hệ số góc của hai đường thẳng $AP, BP$, khi đó $t = \\dfrac{\\alpha - \\beta}{1 + \\alpha\\beta}$.\n' +
      'Gọi $f(t)$ là diện tích miền phẳng được giới hạn bởi đường cong đó, hai đường thẳng $x = -1$, $x = 1$ và trục $Ox$. Biết $f\'\\left(\\dfrac{\\sqrt{3}}{3}\\right) = p + q\\sqrt{3}\\pi$, trong đó $p, q$ là các số hữu tỉ. Tính $p^2 + q^2$.',
    correctAnswer: '37',
    explanation:
      'Gọi $a, b$ là góc tạo bởi $AP, BP$ với chiều dương trục $Ox$ ($0 < b < \\dfrac{\\pi}{2} < a < \\pi$), khi đó $\\alpha = \\tan a$, $\\beta = \\tan b$ và $\\theta = \\angle APB = a - b \\in \\left(0; \\dfrac{\\pi}{2}\\right)$.\n' +
      'Theo điều kiện ii): $t = \\tan(a - b) = \\tan\\theta$. Do $\\angle APB = \\theta$ không đổi nên quỹ tích $P$ là cung tròn đi qua $A, B$ nằm phía trên $Ox$, tâm $E(0; \\cot\\theta)$ và bán kính $r = \\dfrac{1}{\\sin\\theta}$.\n' +
      'Hai đường thẳng $x = -1$ và $x = 1$ cắt đường tròn tại $C(-1; 2\\cot\\theta)$ và $D(1; 2\\cot\\theta)$, tạo thành hình chữ nhật $ABCD$ có diện tích $4\\cot\\theta$.\n' +
      'Diện tích miền phẳng là $f(t) = S_{\\text{quạt } ECD} + S_{ABCD} - S_{\\Delta ECD} = \\dfrac{1}{2}r^2(2\\theta) + \\dfrac{3}{4}S_{ABCD} = \\dfrac{\\theta}{\\sin^2\\theta} + 3\\cot\\theta$.\n' +
      'Lấy đạo hàm theo $t$ (với $\\dfrac{d\\theta}{dt} = \\cos^2\\theta$):\n' +
      '$f\'(t) = -\\dfrac{2(\\sin\\theta + \\theta\\cos\\theta)}{\\sin^3\\theta} \\cdot \\cos^2\\theta$.\n' +
      'Tại $t = \\dfrac{\\sqrt{3}}{3}$ ta có $\\theta = \\dfrac{\\pi}{6}$, suy ra $f\'\\left(\\dfrac{\\sqrt{3}}{3}\\right) = -\\dfrac{2\\left(\\frac{1}{2} + \\frac{\\pi}{6}\\cdot\\frac{\\sqrt{3}}{2}\\right)}{\\frac{1}{8}} \\cdot \\dfrac{3}{4} = -6 - \\sqrt{3}\\pi$.\n' +
      'Do đó $p = -6, q = -1 \\Rightarrow p^2 + q^2 = 36 + 1 = 37$.',
  },
];
