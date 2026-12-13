import { Question } from '../types';

export const QUESTIONS_DE24: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Một mẫu số liệu ghép nhóm có độ lệch chuẩn bằng $3$ thì có phương sai bằng',
    options: [
      { key: 'A', text: '$s^2 = 6$.' },
      { key: 'B', text: '$s^2 = 3$.' },
      { key: 'C', text: '$s^2 = 9$.' },
      { key: 'D', text: '$s^2 = \\sqrt{3}$.' },
    ],
    correctAnswer: 'C',
    explanation: 'Độ lệch chuẩn $s = 3$ thì có phương sai là $s^2 = 3^2 = 9$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ toạ độ $Oxyz$, cho $\\vec{a} = (2; 3; 3)$, $\\vec{b} = (0; -2; -1)$, $\\vec{c} = (1; -2; 1)$. Khi đó toạ độ của vectơ $\\vec{u} = 2\\vec{a} + \\vec{b} - \\vec{c}$ là',
    options: [
      { key: 'A', text: '$\\vec{u} = (1; 2; 3)$.' },
      { key: 'B', text: '$\\vec{u} = (3; 6; 4)$.' },
      { key: 'C', text: '$\\vec{u} = (1; 3; 3)$.' },
      { key: 'D', text: '$\\vec{u} = (3; -1; 5)$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $2\\vec{a} = (4; 6; 6)$, do đó $\\vec{u} = 2\\vec{a} + \\vec{b} - \\vec{c} = (4 + 0 - 1;\\, 6 - 2 + 2;\\, 6 - 1 - 1) = (3; 6; 4)$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ có đồ thị như hình vẽ bên dưới.\nHàm số đã cho đồng biến trên khoảng nào dưới đây?',
    diagramType: 'DE24_GRAPH_P1_Q3',
    options: [
      { key: 'A', text: '$(0; 2)$.' },
      { key: 'B', text: '$(0; +\\infty)$.' },
      { key: 'C', text: '$(2; +\\infty)$.' },
      { key: 'D', text: '$(-\\infty; 2)$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Dựa vào đồ thị ta thấy, đồ thị hàm số đi lên từ trái sang phải trong khoảng $(2; +\\infty)$ nên hàm số đã cho đồng biến trên khoảng $(2; +\\infty)$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Đồ thị hàm số $y = \\dfrac{x + 3}{x - 1}$ có đường tiệm cận đứng là',
    options: [
      { key: 'A', text: '$y = 1$.' },
      { key: 'B', text: '$x = -3$.' },
      { key: 'C', text: '$x = 1$.' },
      { key: 'D', text: '$x = -1$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Tập xác định $D = \\mathbb{R} \\setminus \\{1\\}$. Ta có $\\lim_{x \\to 1^+} \\dfrac{x + 3}{x - 1} = +\\infty$. Do đó đường thẳng $x = 1$ là đường tiệm cận đứng của đồ thị hàm số đã cho.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ có đồ thị trên đoạn $[-2; 2]$ như hình vẽ.\nGọi giá trị lớn nhất và giá trị nhỏ nhất của hàm số trên đoạn $[-2; 2]$ lần lượt là $M$ và $m$. Khi đó $M - m$ bằng',
    diagramType: 'DE24_GRAPH_P1_Q5',
    options: [
      { key: 'A', text: '$5$.' },
      { key: 'B', text: '$-4$.' },
      { key: 'C', text: '$0$.' },
      { key: 'D', text: '$3$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dựa vào đồ thị trên đoạn $[-2; 2]$, ta có $M = 1$ và $m = -4$. Vậy $M - m = 1 - (-4) = 5$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ tọa độ $Oxyz$, cho điểm $M(2; 1; -3)$. Hình chiếu vuông góc của điểm $M(2; 1; -3)$ trên trục $Ox$ có tọa độ là',
    options: [
      { key: 'A', text: '$(0; 1; 0)$.' },
      { key: 'B', text: '$(0; 1; -3)$.' },
      { key: 'C', text: '$(2; 0; 0)$.' },
      { key: 'D', text: '$(0; 0; -3)$.' },
    ],
    correctAnswer: 'C',
    explanation: 'Hình chiếu vuông góc của điểm $M(2; 1; -3)$ trên trục $Ox$ có tọa độ là $(2; 0; 0)$.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian $Oxyz$, cho $\\vec{a} = (2; -2; 6)$. Khi đó độ dài của vectơ $\\vec{a}$ là',
    options: [
      { key: 'A', text: '$|\\vec{a}| = 44$.' },
      { key: 'B', text: '$|\\vec{a}| = \\sqrt{11}$.' },
      { key: 'C', text: '$|\\vec{a}| = 6$.' },
      { key: 'D', text: '$|\\vec{a}| = 2\\sqrt{11}$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Độ dài của vectơ $\\vec{a}$ là $|\\vec{a}| = \\sqrt{2^2 + (-2)^2 + 6^2} = \\sqrt{44} = 2\\sqrt{11}$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Tìm hiểu thời gian hoàn thành một bài tập (đơn vị: phút) của một số học sinh thu được kết quả sau:\nKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng bao nhiêu?',
    diagramType: 'DE24_TABLE_P1_Q8',
    options: [
      { key: 'A', text: '$16$.' },
      { key: 'B', text: '$4$.' },
      { key: 'C', text: '$20$.' },
      { key: 'D', text: '$15$.' },
    ],
    correctAnswer: 'C',
    explanation: 'Khoảng biến thiên của mẫu số liệu ghép nhóm trên là $R = 20 - 0 = 20$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (2; 3; 3)$, $\\vec{b} = (3; 2; -1)$. Khi đó tích vô hướng $\\vec{a} \\cdot \\vec{b}$ bằng',
    options: [
      { key: 'A', text: '$\\vec{a} \\cdot \\vec{b} = 3$.' },
      { key: 'B', text: '$\\vec{a} \\cdot \\vec{b} = 9$.' },
      { key: 'C', text: '$\\vec{a} \\cdot \\vec{b} = 7$.' },
      { key: 'D', text: '$\\vec{a} \\cdot \\vec{b} = 15$.' },
    ],
    correctAnswer: 'B',
    explanation: 'Ta có $\\vec{a} \\cdot \\vec{b} = 2 \\cdot 3 + 3 \\cdot 2 + 3 \\cdot (-1) = 9$.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho $f(x)$ là hàm số lẻ, $g(x)$ là hàm số chẵn và $f(x) + g(x) = e^x + x$. Tìm $f(x)$.',
    options: [
      { key: 'A', text: '$\\dfrac{e^x - e^{-x}}{2}$.' },
      { key: 'B', text: '$\\dfrac{e^x + e^{-x}}{2}$.' },
      { key: 'C', text: '$\\dfrac{e^x - e^{-x} - 2x}{2}$.' },
      { key: 'D', text: '$\\dfrac{e^x - e^{-x} + 2x}{2}$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Do $f$ lẻ và $g$ chẵn nên $f(-x) = -f(x)$ và $g(-x) = g(x)$.\n' +
      'Thay $x$ bởi $-x$ ta được hệ: $\\begin{cases} f(x) + g(x) = e^x + x \\\\ -f(x) + g(x) = e^{-x} - x \\end{cases}$.\n' +
      'Trừ hai phương trình theo vế, ta được $2f(x) = e^x - e^{-x} + 2x \\Rightarrow f(x) = \\dfrac{e^x - e^{-x} + 2x}{2}$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho $f(x) = \\begin{cases} (a - 2)x + 4a - 6, & x \\le 1, \\\\ a^x + 2, & x > 1. \\end{cases}$ Biết với mọi $x_1 \\ne x_2$ đều có $\\dfrac{f(x_1) - f(x_2)}{x_1 - x_2} > 0$.\nTìm tập giá trị của $a$.',
    options: [
      { key: 'A', text: '$\\left(1; \\dfrac{3}{2}\\right]$.' },
      { key: 'B', text: '$\\left(2; \\dfrac{5}{2}\\right]$.' },
      { key: 'C', text: '$\\left[\\dfrac{3}{2}; 2\\right)$.' },
      { key: 'D', text: '$\\left(1; \\dfrac{5}{2}\\right]$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Điều kiện đã cho tương đương với $f(x)$ đồng biến trên $\\mathbb{R}$.\n' +
      'Nhánh thứ nhất đồng biến khi $a - 2 > 0$; nhánh thứ hai đồng biến khi $a > 1$; và tại điểm ghép $x = 1$ cần $(a - 2) \\cdot 1 + 4a - 6 \\le a^1 + 2 \\Leftrightarrow 5a - 8 \\le a + 2 \\Leftrightarrow a \\le \\dfrac{5}{2}$.\n' +
      'Kết hợp lại ta được $2 < a \\le \\dfrac{5}{2}$, tức là $a \\in \\left(2; \\dfrac{5}{2}\\right]$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho góc nhọn $\\alpha, \\beta$ thỏa mãn $\\dfrac{\\cos\\alpha}{1 - \\sin\\alpha} = \\tan\\beta$, $\\dfrac{1 + \\sin\\alpha}{\\cos\\alpha} = \\tan(6\\alpha - 2\\beta)$, thì kết luận nào sau đây không thể xảy ra',
    options: [
      { key: 'A', text: '$\\alpha = 30^\\circ$.' },
      { key: 'B', text: '$\\alpha = 70^\\circ$.' },
      { key: 'C', text: '$\\beta = 50^\\circ$.' },
      { key: 'D', text: '$\\beta = 80^\\circ$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ta có $\\tan\\beta = \\dfrac{\\cos\\alpha}{1 - \\sin\\alpha} = \\dfrac{\\cos\\frac{\\alpha}{2} + \\sin\\frac{\\alpha}{2}}{\\cos\\frac{\\alpha}{2} - \\sin\\frac{\\alpha}{2}} = \\tan\\left(\\dfrac{\\pi}{4} + \\dfrac{\\alpha}{2}\\right)$.\n' +
      'Vì $\\alpha, \\beta$ là góc nhọn nên $\\beta = 45^\\circ + \\dfrac{\\alpha}{2}$.\n' +
      'Lại có $\\dfrac{\\cos\\alpha}{1 - \\sin\\alpha} = \\dfrac{1 + \\sin\\alpha}{\\cos\\alpha} \\Rightarrow \\tan(6\\alpha - 2\\beta) = \\tan\\beta \\Rightarrow 6\\alpha - 3\\beta = k \\cdot 180^\\circ \\Rightarrow \\beta = 2\\alpha + k \\cdot 60^\\circ$ ($k \\in \\mathbb{Z}$).\n' +
      '• Với $\\alpha = 30^\\circ \\Rightarrow \\beta = 60^\\circ$ (thỏa mãn với $k = 0$).\n' +
      '• Với $\\alpha = 70^\\circ \\Leftrightarrow \\beta = 80^\\circ$ (thỏa mãn với $k = -1$).\n' +
      '• Với $\\beta = 50^\\circ \\Rightarrow \\alpha = 10^\\circ$, khi đó $\\beta - 2\\alpha = 30^\\circ$ không chia hết cho $60^\\circ$, nên $\\beta = 50^\\circ$ không thể xảy ra.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText: 'Cho hàm số $y = \\dfrac{x^2 - 3x + 6}{x - 1}$.',
    statements: [
      {
        key: 'a',
        text: 'Tọa độ điểm cực tiểu của đồ thị hàm số là $(a; b)$. Khi đó, ta có $a^2 + b = 12$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Tiệm cận xiên của đồ thị hàm số là $y = x - 2$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Gọi $I$ là giao điểm hai đường tiệm cận của đồ thị hàm số. Tiếp tuyến của đồ thị hàm số tại điểm có hoành độ $x = 2$ cắt hai đường tiệm cận tại $A, B$. Diện tích tam giác $IAB$ bằng $12$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Có tất cả $9$ giá trị nguyên của tham số $m$ để phương trình $\\dfrac{x^2 - 3x + 6}{x - 1} = m$ có hai nghiệm phân biệt $x_1, x_2$ thỏa mãn $x_1 < 2 < x_2 < 15$.',
        correct: true,
      },
    ],
    explanation:
      'Tập xác định $D = \\mathbb{R} \\setminus \\{1\\}$. Ta có $y = x - 2 + \\dfrac{4}{x - 1}$ và $y\' = \\dfrac{x^2 - 2x - 3}{(x - 1)^2} = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.\n' +
      '• a) Đúng: Điểm cực tiểu là $(3; 3) \\Rightarrow a^2 + b = 3^2 + 3 = 12$.\n' +
      '• b) Đúng: Tiệm cận xiên là $y = x - 2$.\n' +
      '• c) Sai: Tại $x = 2$, $M(2; 4)$ và $y\'(2) = -3$, tiếp tuyến là $y = -3x + 10$. Hai đường tiệm cận cắt nhau tại $I(1; -1)$; tiếp tuyến cắt $x = 1$ tại $A(1; 7)$ và cắt $y = x - 2$ tại $B(3; 1)$. Diện tích $S_{\\triangle IAB} = \\dfrac{1}{2} \\cdot IA \\cdot |x_B - x_I| = \\dfrac{1}{2} \\cdot 8 \\cdot 2 = 8 \\ne 12$.\n' +
      '• d) Đúng: Dựa vào bảng biến thiên, phương trình có hai nghiệm phân biệt $x_1 < 2 < x_2 < 15$ khi và chỉ khi $f(2) < m < f(15) \\Leftrightarrow 4 < m < \\dfrac{93}{7} \\approx 13,29$. Với $m \\in \\mathbb{Z}$ thì $m \\in \\{5; 6; 7; 8; 9; 10; 11; 12; 13\\}$, có đúng $9$ giá trị.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong không gian với hệ trục tọa độ $Oxyz$, cho khối chóp $S.ABCD$ có đáy $ABCD$ là hình diều, với $A(0; 0; 0)$, $B(2; 2; 0)$, $C(0; 6; 0)$, $D(-2; 2; 0)$ và $S(0; 0; 6)$.\nGọi $M$ là trung điểm của $BD$. Điểm $Q$ di động trên đoạn $SC$.',
    diagramType: 'DE24_PYRAMID_P2_Q2',
    statements: [
      {
        key: 'a',
        text: 'Cạnh ngắn nhất của khối chóp có độ dài $2\\sqrt{2}$ và thể tích của khối chóp $S.ABCD$ bằng $24$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Ta có $M(0; 2; 0)$ và $SM = 2\\sqrt{10}$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Góc $\\widehat{BCS}$ thỏa mãn $\\cos\\widehat{BCS} = \\dfrac{\\sqrt{10}}{5}$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Khi $Q$ di động trên đoạn $SC$, diện tích tam giác $BDQ$ đạt giá trị nhỏ nhất bằng $4\\sqrt{2}$ tại điểm $Q$ thỏa mãn $SQ = 2QC$.',
        correct: true,
      },
    ],
    explanation:
      '• a) Đúng: $AB = AD = 2\\sqrt{2}$ là các cạnh ngắn nhất; $AC = 6, BD = 4, AC \\perp BD \\Rightarrow S_{ABCD} = \\dfrac{1}{2} \\cdot 6 \\cdot 4 = 12$. Chiều cao $SA = 6 \\Rightarrow V = \\dfrac{1}{3} \\cdot 12 \\cdot 6 = 24$.\n' +
      '• b) Đúng: $M(0; 2; 0)$ và $SM = \\sqrt{0^2 + 2^2 + (-6)^2} = \\sqrt{40} = 2\\sqrt{10}$.\n' +
      '• c) Đúng: $\\overrightarrow{CB} = (2; -4; 0), \\overrightarrow{CS} = (0; -6; 6) \\Rightarrow \\cos\\widehat{BCS} = \\dfrac{24}{2\\sqrt{5} \\cdot 6\\sqrt{2}} = \\dfrac{\\sqrt{10}}{5}$.\n' +
      '• d) Đúng: Đặt $\\dfrac{SQ}{SC} = t \\in [0; 1] \\Rightarrow Q(0; 6t; 6 - 6t)$. Do $BD \\perp (SAC)$ nên $QM \\perp BD$. Ta có $QM^2 = (6t - 2)^2 + (6 - 6t)^2 = 72\\left(t - \\dfrac{2}{3}\\right)^2 + 8 \\ge 8 \\Rightarrow QM \\ge 2\\sqrt{2}$. Dấu bằng tại $t = \\dfrac{2}{3}$ (tức $SQ = 2QC$), khi đó $S_{BDQ,\\min} = \\dfrac{1}{2} \\cdot 4 \\cdot 2\\sqrt{2} = 4\\sqrt{2}$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Gọi giao điểm của đường thẳng $y = -x + 5$ với hai đường cong $y = 3^x$, $y = \\log_2 x$ lần lượt là $(a_1; b_1)$, $(a_2; b_2)$.',
    statements: [
      {
        key: 'a',
        text: '$a_1 < b_2$.',
        correct: true,
      },
      {
        key: 'b',
        text: '$a_1 b_2 < a_2 b_1$.',
        correct: true,
      },
      {
        key: 'c',
        text: '$a_1^2 + b_1^2 > a_2^2 + b_2^2$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Trong mặt phẳng toạ độ $Oxy$ (đơn vị trên các trục tính bằng kilômét), hai trạm thu phát sóng $A$ và $B$ lần lượt được đặt tại hai vị trí $(a_1; b_1)$ và $(a_2; b_2)$. Khoảng cách giữa hai trạm thu phát sóng $A$ và $B$ nhỏ hơn $3\\text{ km}$.',
        correct: true,
      },
    ],
    explanation:
      '• a) Đúng: Vì $3^{a_1} + a_1 = 5 \\Rightarrow a_1 \\in (1,21; 1,22)$ và $2^{b_2} + b_2 = 5 \\Rightarrow b_2 \\in (1,71; 1,72)$. Suy ra $a_1 < b_2$.\n' +
      '• b) Đúng: Do $a_1 < b_2 < a_2 < b_1$ và các số đều dương nên $\\dfrac{b_1}{a_1} > \\dfrac{b_2}{a_2} \\Rightarrow a_1 b_2 < a_2 b_1$.\n' +
      '• c) Đúng: Gọi $M(2,5; 2,5)$ là hình chiếu của $O$ lên đường thẳng $x + y = 5$. Vì $|a_1 - 2,5| > |a_2 - 2,5|$ nên điểm $(a_1; b_1)$ xa $M$ hơn $(a_2; b_2)$, do đó $a_1^2 + b_1^2 > a_2^2 + b_2^2$.\n' +
      '• d) Đúng: $a_2 - a_1 = 5 - (a_1 + b_2) < 5 - (1,21 + 1,71) = 2,08$. Vì $A, B$ cùng thuộc $x + y = 5$ nên $AB = \\sqrt{2}(a_2 - a_1) < 2,08\\sqrt{2} \\approx 2,94 < 3\\text{ km}$.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Hai thùng hàng $A, B$ đều chứa $25$ quả táo. Kết quả kiểm tra cân nặng của $25$ quả táo ở mỗi thùng $A$ và $B$ được cho ở bảng sau:',
    diagramType: 'DE24_TABLE_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm về cân nặng các quả táo ở thùng $A$ là $\\Delta_Q \\approx 11,7\\text{ (g)}$ (làm tròn kết quả đến hàng phần chục).',
        correct: true,
      },
      {
        key: 'b',
        text: 'Lấy ngẫu nhiên một quả táo từ thùng $A$ và một quả táo từ thùng $B$. Xác suất để hai quả táo lấy ra đều nặng từ $270\\text{g}$ trở lên là $0,6384$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Căn cứ vào phương sai của mẫu số liệu ghép nhóm trên thì cân nặng quả táo ở thùng $A$ phân tán hơn cân nặng quả táo ở thùng $B$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Lấy ngẫu nhiên một quả táo ở thùng $A$. Xác suất để quả táo đó có cân nặng từ $280\\text{g}$ trở lên là $0,28$.',
        correct: true,
      },
    ],
    explanation:
      '• a) Đúng: Ở thùng $A$ ($n = 25$), $Q_1 = 270 + \\dfrac{6,25 - 6}{12} \\cdot 10 = \\dfrac{6485}{24}$; $Q_3 = 280 + \\dfrac{18,75 - 18}{4} \\cdot 10 = \\dfrac{2255}{8}$. Suy ra $\\Delta_Q = Q_3 - Q_1 = \\dfrac{35}{3} \\approx 11,7\\text{ (g)}$.\n' +
      '• b) Đúng: Số quả nặng từ $270\\text{g}$ trở lên ở thùng $A$ là $12 + 4 + 3 = 19$, ở thùng $B$ là $7 + 10 + 4 = 21$. Xác suất là $\\dfrac{19 \\cdot 21}{25 \\cdot 25} = \\dfrac{399}{625} = 0,6384$.\n' +
      '• c) Đúng: $\\bar{x}_A = 275,8 \\Rightarrow s_A^2 = 111,36$; $\\bar{x}_B = 280,2 \\Rightarrow s_B^2 = 104,96$. Vì $s_A^2 > s_B^2$ nên cân nặng táo ở thùng $A$ phân tán hơn thùng $B$.\n' +
      '• d) Đúng: Số quả nặng từ $280\\text{g}$ trở lên ở thùng $A$ là $4 + 3 = 7$, xác suất là $\\dfrac{7}{25} = 0,28$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Đầu năm nay, một hợp tác xã nông nghiệp dùng $98$ triệu đồng để mua một máy gặt đập liên hợp cỡ lớn và đưa ngay vào sản xuất. Chi phí sửa chữa, bảo dưỡng trong năm thứ nhất là $12$ triệu đồng. Từ năm thứ hai trở đi, chi phí sửa chữa, bảo dưỡng mỗi năm tăng $4$ triệu đồng so với năm trước. Nếu hợp tác xã thanh lí máy khi chi phí bình quân hằng năm nhỏ nhất thì thời gian sử dụng máy là bao nhiêu năm?\n(Chú thích: chi phí bình quân hằng năm là (chi phí mua + tổng chi phí bảo dưỡng) chia cho (số năm sử dụng))',
    correctAnswer: '7',
    explanation:
      'Chi phí bảo dưỡng từng năm lập thành cấp số cộng với $a_1 = 12, d = 4$. Tổng chi phí bảo dưỡng sau $n$ năm là $S_n = 12n + \\dfrac{n(n - 1)}{2} \\cdot 4 = 2n^2 + 10n$.\n' +
      'Chi phí bình quân hằng năm là $p(n) = \\dfrac{S_n + 98}{n} = 2n + 10 + \\dfrac{98}{n}$.\n' +
      'Theo bất đẳng thức AM-GM: $p(n) \\ge 2\\sqrt{2n \\cdot \\dfrac{98}{n}} + 10 = 38$.\n' +
      'Dấu bằng xảy ra khi $2n = \\dfrac{98}{n} \\Leftrightarrow n = 7$. Vậy thời gian sử dụng máy là $7$ năm.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Một ngọn núi trên đảo được mô hình hóa bởi hình nón tròn xoay, ban đầu có bán kính đáy $2,5\\text{ km}$ và chiều cao $1\\text{ km}$. Một tàu chữa cháy neo cách tâm đáy ngọn núi $3\\text{ km}$ và luôn hướng vòi phun vào đỉnh phần núi còn lại. Giả sử trong quá trình rửa trôi, phần núi còn lại luôn đồng dạng với hình nón ban đầu. Khi chiều cao còn lại là $x\\text{ km}$, thời gian cần để rửa trôi phần núi từ chiều cao $x$ đến $0$ tỉ lệ với $F(x) = \\dfrac{x^5}{5} + 3x^3$. Tại thời điểm đã sử dụng một nửa tổng thời gian, góc $\\alpha$ giữa vòi phun và mặt biển bằng bao nhiêu? (Làm tròn đến hàng phần mười của độ.)',
    correctAnswer: '14,9',
    explanation:
      'Gọi $x\\text{ (km)}$ là chiều cao phần núi còn lại khi đã sử dụng một nửa tổng thời gian.\n' +
      'Ta có $F(1) = \\dfrac{1}{5} + 3 = \\dfrac{16}{5}$. Do thời gian còn lại bằng một nửa tổng thời gian nên $F(x) = \\dfrac{1}{2} F(1) = \\dfrac{8}{5} \\Leftrightarrow \\dfrac{x^5}{5} + 3x^3 = \\dfrac{8}{5} \\Leftrightarrow x^5 + 15x^3 - 8 = 0$.\n' +
      'Vì $f(x) = x^5 + 15x^3 - 8$ đồng biến trên $(0; 1)$, giải phương trình ta được nghiệm duy nhất $x \\approx 0,7998$.\n' +
      'Khi đó $\\tan\\alpha = \\dfrac{x}{3} \\approx \\dfrac{0,7998}{3} \\Rightarrow \\alpha \\approx 14,9^\\circ$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho hàm số $f(x) = (x - 2)^2(x - a)$, $a \\in \\mathbb{R}$. Nếu đường thẳng $y = t(x - 2)$ ($t > 0$) cắt đường cong $y = f(x)$ tại ba giao điểm lần lượt là $A(x_1, f(x_1))$, $B(x_2, f(x_2))$, $C(x_3, f(x_3))$, và $x_1 < x_2 < x_3$, $x_3 - x_1 = 1$. Gọi hệ số góc của tiếp tuyến của $y = f(x)$ tại hai điểm $A, C$ lần lượt là $k_1, k_2$, nếu $\\dfrac{k_1}{k_2} = \\dfrac{15}{7}$, tìm giá trị của $a$.',
    correctAnswer: '1,5',
    explanation:
      'Phương trình hoành độ giao điểm: $(x - 2)^2(x - a) = t(x - 2) \\Leftrightarrow x = 2$ hoặc $g(x) = x^2 - (a + 2)x + 2a - t = 0$.\n' +
      'Vì $g(2) = -t < 0$ nên $x_1 < 2 < x_3$ với $x_2 = 2$, $x_1 + x_3 = a + 2$ và $x_3 - x_1 = 1 \\Rightarrow x_1 = \\dfrac{a + 1}{2}$, $x_3 = \\dfrac{a + 3}{2}$.\n' +
      'Điều kiện $x_1 < 2 < x_3 \\Leftrightarrow 1 < a < 3$.\n' +
      'Ta có $f\'(x) = (x - 2)(3x - 2a - 2) \\Rightarrow k_1 = f\'(x_1) = \\dfrac{(a - 3)(-a - 1)}{4}$, $k_2 = f\'(x_3) = \\dfrac{(a - 1)(-a + 5)}{4}$.\n' +
      'Do đó $\\dfrac{k_1}{k_2} = \\dfrac{(a - 3)(a + 1)}{(a - 1)(a - 5)} = \\dfrac{15}{7} \\Leftrightarrow 8a^2 - 76a + 96 = 0 \\Leftrightarrow a = \\dfrac{3}{2}$ (nhận) hoặc $a = 8$ (loại). Vậy $a = 1,5$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Khi gán lần lượt các số $2, 4, 8, 16, 32$ vào năm đỉnh của hình chóp tứ giác đều như hình bên dưới, xác suất để tích của ba số ứng với ba đỉnh của hai mặt được tô cùng màu bằng nhau là bao nhiêu?\n(Quy ước rằng các cách trùng nhau sau khi quay được xem là một cách.)',
    diagramType: 'DE24_PYRAMID_P3_Q4',
    correctAnswer: '0,2',
    explanation:
      'Đỉnh trên cùng $A$ có $5$ cách chọn số. Bốn số còn lại xếp vào $4$ đỉnh đáy theo vòng tròn có $(4 - 1)! = 6$ cách; do hai mặt bên đối diện $ABC$ và $ADE$ được tô màu, khi quay quanh trục đứng có $2$ cách định hướng không trùng nhau nên tổng số cách gán là $5 \\cdot 6 \\cdot 2 = 60$.\n' +
      'Viết các số dưới dạng $2^1, 2^2, 2^3, 2^4, 2^5$. Để tích hai mặt tô màu bằng nhau, tổng bốn số mũ còn lại phải chẵn, nên số ở đỉnh $A$ phải có số mũ lẻ: $2^1, 2^3$ hoặc $2^5$.\n' +
      '• $A = 2^1$: $(2 + 5 = 3 + 4)$ cho $4$ cách gán bốn đỉnh đáy.\n' +
      '• $A = 2^3$: $(1 + 5 = 2 + 4)$ cho $4$ cách gán bốn đỉnh đáy.\n' +
      '• $A = 2^5$: $(1 + 4 = 2 + 3)$ cho $4$ cách gán bốn đỉnh đáy.\n' +
      'Vậy xác suất cần tìm là $\\dfrac{4 + 4 + 4}{60} = \\dfrac{12}{60} = \\dfrac{1}{5} = 0,2$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho tam giác đều $ABC$ có cạnh bằng $6$. Đường thẳng $l$ cắt các cạnh $AC, AB$ lần lượt tại $D, E$ (khác các đỉnh của tam giác $ABC$). Gấp tam giác $ADE$ lên sao cho mặt phẳng $(ADE)$ vuông góc với mặt phẳng $(BCDE)$. Khi đó, giá trị lớn nhất của thể tích khối chóp tứ giác $A.BCDE$ là bao nhiêu?',
    correctAnswer: '6√3',
    explanation:
      'Đặt $AD = x, AE = y$ ($0 < x, y < 6$). Ta có $S_{\\triangle ADE} = \\dfrac{\\sqrt{3}}{4}xy$, $S_{\\triangle ABC} = 9\\sqrt{3} \\Rightarrow S_{BCDE} = 9\\sqrt{3} - \\dfrac{\\sqrt{3}}{4}xy$.\n' +
      'Đường cao khối chóp từ $A$ là đường cao $AF$ của $\\triangle ADE$: $DE = \\sqrt{x^2 + y^2 - xy} \\ge \\sqrt{xy}$ nên $AF = \\dfrac{\\frac{\\sqrt{3}}{2}xy}{\\sqrt{x^2 + y^2 - xy}} \\le \\dfrac{\\sqrt{3}}{2}\\sqrt{xy}$.\n' +
      'Do đó $V_{A.BCDE} = \\dfrac{1}{3} S_{BCDE} \\cdot AF \\le \\dfrac{\\sqrt{xy}}{2}\\left(9 - \\dfrac{xy}{4}\\right)$. Đặt $t = \\sqrt{xy} \\in (0; 6)$, xét $f(t) = -\\dfrac{t^3}{8} + \\dfrac{9}{2}t$.\n' +
      'Ta có $f\'(t) = -\\dfrac{3}{8}t^2 + \\dfrac{9}{2} = 0 \\Leftrightarrow t = 2\\sqrt{3} \\in (0; 6)$ (đạt được khi $x = y = 2\\sqrt{3}$).\n' +
      'Vậy $V_{\\max} = f(2\\sqrt{3}) = 6\\sqrt{3} \\approx 10,39$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho hình lập phương $ABCD.A_1B_1C_1D_1$ có cạnh bằng $1$, $P$ là một điểm bất kỳ trong không gian. Nếu điểm $P$ thỏa mãn $\\overrightarrow{CP} = \\overrightarrow{CD} + \\lambda \\overrightarrow{CC_1}$ ($0 \\le \\lambda \\le 1$), thì miền giá trị của diện tích thiết diện của hình lập phương đi qua ba điểm $A_1, P, C$ là gì?',
    correctAnswer: '[√6/2; √2]',
    explanation:
      'Vì $\\overrightarrow{CP} = \\overrightarrow{CD} + \\lambda \\overrightarrow{DD_1}$ ($0 \\le \\lambda \\le 1$) nên $P$ di động trên đoạn $DD_1$.\n' +
      'Lấy $P_1 \\in BB_1$ sao cho $DP = B_1P_1 = a \\in [0; 1]$, thiết diện đi qua $A_1, P, C$ là hình bình hành $PCP_1A_1$.\n' +
      'Chọn hệ trục tọa độ gốc $D(0; 0; 0)$, ta có $C(0; 1; 0), A_1(1; 0; 1), P(0; 0; a) \\Rightarrow \\overrightarrow{CA_1} = (1; -1; 1), \\overrightarrow{CP} = (0; -1; a)$.\n' +
      'Diện tích thiết diện $S = |[\\overrightarrow{CP}, \\overrightarrow{CA_1}]| = \\sqrt{2a^2 - 2a + 2} = \\sqrt{2\\left(a - \\dfrac{1}{2}\\right)^2 + \\dfrac{3}{2}}$.\n' +
      'Với $a \\in [0; 1]$, $S_{\\min} = \\dfrac{\\sqrt{6}}{2}$ khi $a = \\dfrac{1}{2}$ và $S_{\\max} = \\sqrt{2}$ khi $a = 0$ hoặc $a = 1$.\n' +
      'Vậy miền giá trị của diện tích thiết diện là $\\left[\\dfrac{\\sqrt{6}}{2}; \\sqrt{2}\\right]$.',
  },
];
