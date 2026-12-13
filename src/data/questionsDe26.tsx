import { Question } from '../types';

export const QUESTIONS_DE26: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Đường tiệm cận ngang của đồ thị hàm số $y = \\dfrac{4x + 1}{2x - 2}$ là',
    options: [
      { key: 'A', text: '$y = 2$.' },
      { key: 'B', text: '$x = 2$.' },
      { key: 'C', text: '$x = 1$.' },
      { key: 'D', text: '$y = 1$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{1\\}$.\n' +
      'Ta có $\\lim_{x \\to \\pm\\infty} \\dfrac{4x + 1}{2x - 2} = \\lim_{x \\to \\pm\\infty} \\dfrac{4 + \\frac{1}{x}}{2 - \\frac{2}{x}} = 2$.\n' +
      'Vậy đường tiệm cận ngang của đồ thị hàm số là $y = 2$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Thống kê điểm thi tốt nghiệp môn Toán THPT năm 2024 của lớp $12\\text{D}$ tại một trường THPT thu được kết quả như sau:\nKhoảng biến thiên của mẫu số liệu thống kê trên bằng',
    diagramType: 'DE26_TABLE_P1_Q2',
    options: [
      { key: 'A', text: '$7$.' },
      { key: 'B', text: '$6$.' },
      { key: 'C', text: '$8$.' },
      { key: 'D', text: '$10$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Khoảng biến thiên của mẫu số liệu ghép nhóm trên là $R = 10 - 3 = 7$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho tập vũ trụ $U = \\mathbb{R}$, $A = \\{-2; -1; 1\\}$, $B = \\{x \\mid x^2 - x \\le 0\\}$. Tập hợp được biểu diễn bởi phần gạch sọc trong hình vẽ là',
    diagramType: 'DE26_VENN_P1_Q3',
    options: [
      { key: 'A', text: '$\\{-2; -1\\}$.' },
      { key: 'B', text: '$\\{-1; 1\\}$.' },
      { key: 'C', text: '$\\{-2; 1\\}$.' },
      { key: 'D', text: '$\\{-2; -1; 1\\}$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ta có $B = \\{x \\mid x^2 - x \\le 0\\} = \\{x \\mid 0 \\le x \\le 1\\} = [0; 1]$.\n' +
      'Phần gạch sọc trong hình biểu diễn phần thuộc $A$ nhưng không thuộc $B$, tức là $A \\setminus B = \\{-2; -1\\}$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Một khối hộp chữ nhật có ba kích thước là $5, 6, 7$ có thể tích bằng',
    options: [
      { key: 'A', text: '$70$.' },
      { key: 'B', text: '$35$.' },
      { key: 'C', text: '$210$.' },
      { key: 'D', text: '$105$.' },
    ],
    correctAnswer: 'C',
    explanation: 'Thể tích khối hộp chữ nhật là $V = 5 \\cdot 6 \\cdot 7 = 210$.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Gieo ngẫu nhiên một con xúc sắc có $6$ mặt, cân đối, đồng chất một lần. Xác suất xuất hiện mặt $4$ chấm bằng',
    options: [
      { key: 'A', text: '$\\dfrac{1}{6}$.' },
      { key: 'B', text: '$\\dfrac{1}{3}$.' },
      { key: 'C', text: '$\\dfrac{5}{6}$.' },
      { key: 'D', text: '$\\dfrac{2}{3}$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ta có $n(\\Omega) = 6$. Gọi $A$ là biến cố xuất hiện mặt $4$ chấm thì $n(A) = 1$.\n' +
      'Vậy $P(A) = \\dfrac{n(A)}{n(\\Omega)} = \\dfrac{1}{6}$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có đạo hàm $f\'(x) = (x + 1)^3(x - 1)(x - 2)$. Số điểm cực trị của hàm số đã cho là',
    options: [
      { key: 'A', text: '$1$.' },
      { key: 'B', text: '$3$.' },
      { key: 'C', text: '$2$.' },
      { key: 'D', text: '$0$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Phương trình $f\'(x) = 0 \\Leftrightarrow (x + 1)^3(x - 1)(x - 2) = 0$ có $3$ nghiệm bội lẻ là $x = -1$, $x = 1$, $x = 2$.\n' +
      'Do $f\'(x)$ đổi dấu khi đi qua cả $3$ nghiệm này nên hàm số có $3$ điểm cực trị.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho $\\vec{a} = (-3; 2; 5)$, $\\vec{b} = (1; 5; -1)$, thì $(\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b}) =$',
    options: [
      { key: 'A', text: '$11$.' },
      { key: 'B', text: '$-13$.' },
      { key: 'C', text: '$45$.' },
      { key: 'D', text: '$3$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ta có $\\vec{a} + \\vec{b} = (-2; 7; 4)$ và $\\vec{a} - \\vec{b} = (-4; -3; 6)$.\n' +
      'Do đó $(\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b}) = (-2)(-4) + 7(-3) + 4 \\cdot 6 = 8 - 21 + 24 = 11$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho tứ diện $ABCD$ có $G$ là trọng tâm tam giác $ABC$. Véc tơ $\\overrightarrow{DA} + \\overrightarrow{DB} + \\overrightarrow{DC}$ bằng',
    options: [
      { key: 'A', text: '$2\\overrightarrow{DG}$.' },
      { key: 'B', text: '$3\\overrightarrow{DG}$.' },
      { key: 'C', text: '$3\\overrightarrow{AG}$.' },
      { key: 'D', text: '$\\overrightarrow{DG}$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $\\overrightarrow{DA} + \\overrightarrow{DB} + \\overrightarrow{DC} = 3\\overrightarrow{DG} + (\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC})$.\n' +
      'Vì $G$ là trọng tâm tam giác $ABC$ nên $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$, suy ra $\\overrightarrow{DA} + \\overrightarrow{DB} + \\overrightarrow{DC} = 3\\overrightarrow{DG}$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Hàm số $f(x) = 4^x - 2^x$ có tính chất nào sau đây?',
    options: [
      { key: 'A', text: 'Có giá trị lớn nhất và có giá trị nhỏ nhất.' },
      { key: 'B', text: 'Không có giá trị lớn nhất, có giá trị nhỏ nhất.' },
      { key: 'C', text: 'Có giá trị lớn nhất, không có giá trị nhỏ nhất.' },
      { key: 'D', text: 'Không có giá trị lớn nhất và cũng không có giá trị nhỏ nhất.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Đặt $t = 2^x > 0$. Khi đó $f(x) = t^2 - t = \\left(t - \\dfrac{1}{2}\\right)^2 - \\dfrac{1}{4}$.\n' +
      'Với $t > 0$, hàm số đạt giá trị nhỏ nhất là $-\\dfrac{1}{4}$ tại $t = \\dfrac{1}{2}$ (tức $x = -1$) và không bị chặn trên khi $t \\to +\\infty$, nên không có giá trị lớn nhất.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho $X > 0$, $Y > 0$, $X^{\\ln X} Y^{\\ln Y} = \\sqrt{e}$, $XY = e$, thì $X^{\\ln Y} Y^{\\ln X} =$',
    options: [
      { key: 'A', text: '$e$.' },
      { key: 'B', text: '$\\sqrt{e}$.' },
      { key: 'C', text: '$1$.' },
      { key: 'D', text: '$\\dfrac{1}{2}$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Lấy logarit tự nhiên hai vế của $X^{\\ln X} Y^{\\ln Y} = \\sqrt{e}$ và $XY = e$, ta được:\n' +
      '$\\ln^2 X + \\ln^2 Y = \\dfrac{1}{2}$ và $\\ln X + \\ln Y = 1$.\n' +
      'Do đó $2\\ln X \\ln Y = (\\ln X + \\ln Y)^2 - (\\ln^2 X + \\ln^2 Y) = 1 - \\dfrac{1}{2} = \\dfrac{1}{2}$.\n' +
      'Suy ra $\\ln\\left(X^{\\ln Y} Y^{\\ln X}\\right) = 2\\ln X \\ln Y = \\dfrac{1}{2} \\Rightarrow X^{\\ln Y} Y^{\\ln X} = \\sqrt{e}$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hai hàm số $y = \\sin\\left(2x + \\dfrac{\\pi}{3}\\right)$ và $y = \\cos\\left(x - \\dfrac{\\pi}{6}\\right)$, trên đoạn $[0; 2\\pi]$, tổng hoành độ các giao điểm của đồ thị hai hàm số này là',
    options: [
      { key: 'A', text: '$\\dfrac{10\\pi}{3}$.' },
      { key: 'B', text: '$\\dfrac{13\\pi}{3}$.' },
      { key: 'C', text: '$\\dfrac{16\\pi}{3}$.' },
      { key: 'D', text: '$\\dfrac{19\\pi}{3}$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $\\cos\\left(x - \\dfrac{\\pi}{6}\\right) = \\sin\\left(x + \\dfrac{\\pi}{3}\\right)$.\n' +
      'Phương trình hoành độ giao điểm: $\\sin\\left(2x + \\dfrac{\\pi}{3}\\right) = \\sin\\left(x + \\dfrac{\\pi}{3}\\right)$\n' +
      '$\\Leftrightarrow \\left[\\begin{array}{l} 2x + \\dfrac{\\pi}{3} = x + \\dfrac{\\pi}{3} + 2k\\pi \\\\ 2x + \\dfrac{\\pi}{3} = \\pi - \\left(x + \\dfrac{\\pi}{3}\\right) + 2k\\pi \\end{array}\\right. \\Leftrightarrow \\left[\\begin{array}{l} x = 2k\\pi \\\\ x = \\dfrac{\\pi}{9} + \\dfrac{2k\\pi}{3} \\end{array}\\right.$ ($k \\in \\mathbb{Z}$).\n' +
      'Trên đoạn $[0; 2\\pi]$, các nghiệm là $0; 2\\pi; \\dfrac{\\pi}{9}; \\dfrac{7\\pi}{9}; \\dfrac{13\\pi}{9}$.\n' +
      'Tổng hoành độ các giao điểm là $0 + 2\\pi + \\dfrac{1 + 7 + 13}{9}\\pi = 2\\pi + \\dfrac{7\\pi}{3} = \\dfrac{13\\pi}{3}$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Biết khi $x = 0$, hàm số $f(x) = ax + \\dfrac{b}{e^x}$ đạt giá trị nhỏ nhất là $1$, thì $f(1) + f\'(1) =$',
    options: [
      { key: 'A', text: '$0$.' },
      { key: 'B', text: '$\\dfrac{2}{e}$.' },
      { key: 'C', text: '$1$.' },
      { key: 'D', text: '$2$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Ta có $f\'(x) = a - \\dfrac{b}{e^x}$. Vì hàm số đạt giá trị nhỏ nhất bằng $1$ tại $x = 0$ nên $f(0) = b = 1$ và $f\'(0) = a - b = 0 \\Rightarrow a = 1$.\n' +
      'Thử lại: $f(x) = x + \\dfrac{1}{e^x}$, $f\'(x) = 1 - \\dfrac{1}{e^x} = \\dfrac{e^x - 1}{e^x}$ đổi dấu từ âm sang dương qua $x = 0$ nên đạt GTNN tại $x = 0$ (thỏa mãn).\n' +
      'Suy ra $f(1) = 1 + \\dfrac{1}{e}$ và $f\'(1) = 1 - \\dfrac{1}{e}$, do đó $f(1) + f\'(1) = 2$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText: 'Cho hàm số $y = \\dfrac{x^2 - x + 7}{x + 1}$.',
    statements: [
      {
        key: 'a',
        text: 'Đồ thị hàm số có hai điểm cực trị.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Hàm số nghịch biến trên khoảng $(-4; -1)$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Đường tiệm cận xiên của đồ thị hàm số là đường thẳng $y = x - 2$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Giá trị lớn nhất của hàm số trên khoảng $(-\\infty; -1)$ bằng $3$.',
        correct: false,
      },
    ],
    explanation:
      'Tập xác định: $D = \\mathbb{R} \\setminus \\{-1\\}$. Ta viết lại $y = x - 2 + \\dfrac{9}{x + 1}$.\n' +
      '• a) Đúng: $y\' = 1 - \\dfrac{9}{(x + 1)^2} = 0 \\Leftrightarrow (x + 1)^2 = 9 \\Leftrightarrow \\left[\\begin{array}{l} x = -4 \\\\ x = 2 \\end{array}\\right.$. Đồ thị hàm số có hai điểm cực trị là $A(-4; -9)$ và $B(2; 3)$.\n' +
      '• b) Đúng: Với $x \\in (-4; -1)$ thì $(x + 1)^2 < 9 \\Rightarrow y\' < 0$, nên hàm số nghịch biến trên $(-4; -1)$.\n' +
      '• c) Đúng: $\\lim_{x \\to \\pm\\infty} [y - (x - 2)] = \\lim_{x \\to \\pm\\infty} \\dfrac{9}{x + 1} = 0$, nên đường thẳng $y = x - 2$ là tiệm cận xiên.\n' +
      '• d) Sai: Trên khoảng $(-\\infty; -1)$, hàm số đồng biến trên $(-\\infty; -4)$ và nghịch biến trên $(-4; -1)$ nên đạt giá trị lớn nhất tại $x = -4$ bằng $-9$, không phải $3$.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Điểm $P$ xuất phát từ gốc tọa độ và chuyển động trên trục số. Đồ thị biểu diễn vận tốc $v(t)$ của điểm $P$ tại thời điểm $t$ tính bằng giây, $0 \\le t \\le 6$ như hình vẽ.',
    diagramType: 'DE26_VELOCITY_P2_Q2',
    statements: [
      {
        key: 'a',
        text: 'Khi $t = 2$, vị trí của điểm $P$ là gốc tọa độ.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Trong khoảng $1 < t < 3$, hướng chuyển động của điểm $P$ thay đổi.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Trong $6$ giây sau khi xuất phát, điểm $P$ thay đổi hướng chuyển động $2$ lần.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Trong khoảng $2 < t < 5$, vị trí của điểm $P$ trên trục số giảm theo thời gian.',
        correct: true,
      },
    ],
    explanation:
      '• a) Sai: Trong khoảng $0 < t < 2$, ta có $v(t) > 0$ nên điểm $P$ luôn chuyển động theo chiều dương. Tọa độ lúc $t = 2$ là $\\int_0^2 v(t)\\,dt = \\dfrac{1}{2} \\cdot 2 \\cdot 2 = 2 \\ne 0$.\n' +
      '• b) Đúng: Khi $1 < t < 2$ thì $v(t) > 0$, khi $2 < t < 3$ thì $v(t) < 0$, nên vận tốc đổi dấu tại $t = 2 \\in (1; 3)$, tức hướng chuyển động thay đổi.\n' +
      '• c) Đúng: Trên $[0; 6]$, $v(t)$ đổi dấu $2$ lần tại $t = 2$ (từ $+$ sang $-$) và tại $t = 5$ (từ $-$ sang $+$), nên điểm $P$ đổi hướng $2$ lần.\n' +
      '• d) Đúng: Trong khoảng $2 < t < 5$, $v(t) < 0$ nên tọa độ của điểm $P$ giảm theo thời gian.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong không gian với hệ trục tọa độ $Oxyz$, cho hình chóp $S_k.ABCD$ với $A(0; 0; 0)$, $B(2; 0; 0)$, $C(2; 2; 0)$, $D(0; 2; 0)$ và $S_k(1; 1; k)$, $k > 1$. Đáy $ABCD$ là hình vuông.',
    diagramType: 'DE26_PYRAMID_P2_Q3',
    statements: [
      {
        key: 'a',
        text: 'Diện tích toàn phần của hình chóp $S_k.ABCD$ bằng $4 + 4\\sqrt{k^2 + 1}$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Gọi $S_k\'$ là điểm đối xứng của $S_k$ qua $C$. Nếu $S_k S_k\' = 6$ thì $k = \\sqrt{7}$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Nếu góc giữa mặt bên $ABS_k$ và mặt đáy $ABCD$ bằng $60^\\circ$ thì $k = \\sqrt{2}$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Tam giác $BS_kD$ vuông tại $S_k$ khi và chỉ khi $k = \\sqrt{2}$.',
        correct: true,
      },
    ],
    explanation:
      '• a) Đúng: Đáy $ABCD$ là hình vuông cạnh $2$ nên $S_{\\text{đáy}} = 4$. Hình chóp là chóp tứ giác đều có tâm đáy $T(1; 1; 0)$, trung điểm $M(1; 0; 0)$ của $AB$ cho $S_kM = \\sqrt{0^2 + (-1)^2 + (-k)^2} = \\sqrt{k^2 + 1}$. Diện tích mỗi mặt bên là $\\dfrac{1}{2} \\cdot 2 \\cdot \\sqrt{k^2 + 1} = \\sqrt{k^2 + 1}$, suy ra $S_{\\text{tp}} = 4 + 4\\sqrt{k^2 + 1}$.\n' +
      '• b) Đúng: Vì $C$ là trung điểm của $S_k S_k\'$ nên $S_k S_k\' = 2 S_k C = 2\\sqrt{(2 - 1)^2 + (2 - 1)^2 + (0 - k)^2} = 2\\sqrt{k^2 + 2}$. Theo giả thiết $2\\sqrt{k^2 + 2} = 6 \\Rightarrow k^2 = 7 \\Rightarrow k = \\sqrt{7}$ (vì $k > 1$).\n' +
      '• c) Sai: Góc giữa mặt bên $ABS_k$ và đáy $(ABCD)$ là $\\widehat{S_kMT}$ với $MT = 1$, $TS_k = k \\Rightarrow \\tan\\widehat{S_kMT} = k$. Khi góc bằng $60^\\circ$ thì $k = \\tan 60^\\circ = \\sqrt{3} \\ne \\sqrt{2}$.\n' +
      '• d) Đúng: $\\overrightarrow{S_kB} = (1; -1; -k)$, $\\overrightarrow{S_kD} = (-1; 1; -k) \\Rightarrow \\overrightarrow{S_kB} \\cdot \\overrightarrow{S_kD} = -1 - 1 + k^2 = k^2 - 2$. Tam giác $BS_kD$ vuông tại $S_k \\Leftrightarrow k^2 - 2 = 0 \\Leftrightarrow k = \\sqrt{2}$ (vì $k > 1$).',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Giá đóng cửa của một cổ phiếu là giá của cổ phiếu đó cuối một phiên giao dịch. Bảng sau thống kê giá đóng cửa (đơn vị: nghìn đồng) của hai mã cổ phiếu (A) và (B) trong $50$ ngày giao dịch liên tiếp.',
    diagramType: 'DE26_TABLE_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Xét mẫu số liệu của cổ phiếu (A) ta có số trung bình là $\\bar{x}_A = 23,28$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Xét mẫu số liệu của cổ phiếu (A) ta có phương sai của mẫu số liệu ghép nhóm là $S_x^2 = 7,5216$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Cổ phiếu (A) có mức độ biến động giá lớn hơn cổ phiếu (B).',
        correct: false,
      },
      {
        key: 'd',
        text: 'Giả sử hai nhà đầu tư X và Y, mỗi người chọn ngẫu nhiên một ngày trong chuỗi $50$ ngày khảo sát để mua cổ phiếu tương ứng là A và B. Gọi $x$ và $y$ lần lượt là giá trị đại diện của nhóm chứa giá đóng cửa trong ngày được chọn của nhà đầu tư X và Y. Xác suất để giá của hai cổ phiếu này được coi là ổn định tương đương, cụ thể là chênh lệch giữa $x$ và $y$ không vượt quá $2$ nghìn đồng (tức $|x - y| \\le 2$) là $\\dfrac{58}{125}$.',
        correct: false,
      },
    ],
    explanation:
      'Giá trị đại diện của các nhóm lần lượt là $19; 21; 23; 25; 27$.\n' +
      '• a) Đúng: $\\bar{x}_A = \\dfrac{19 \\cdot 8 + 21 \\cdot 9 + 23 \\cdot 12 + 25 \\cdot 10 + 27 \\cdot 11}{50} = \\dfrac{1164}{50} = 23,28$.\n' +
      '• b) Đúng: $S_A^2 = \\dfrac{8(19 - 23,28)^2 + 9(21 - 23,28)^2 + 12(23 - 23,28)^2 + 10(25 - 23,28)^2 + 11(27 - 23,28)^2}{50} = 7,5216$.\n' +
      '• c) Sai: Với cổ phiếu (B), $\\bar{x}_B = \\dfrac{19 \\cdot 16 + 21 \\cdot 4 + 23 \\cdot 3 + 25 \\cdot 6 + 27 \\cdot 21}{50} = 23,48$ và $S_B^2 = 12,4096 > S_A^2$, nên cổ phiếu (B) có mức độ biến động giá lớn hơn cổ phiếu (A).\n' +
      '• d) Sai: $n(\\Omega) = 50 \\cdot 50 = 2500$. Điều kiện $|x - y| \\le 2$ xảy ra khi hai ngày thuộc cùng một nhóm hoặc hai nhóm kề nhau:\n' +
      '  - Cùng nhóm: $8 \\cdot 16 + 9 \\cdot 4 + 12 \\cdot 3 + 10 \\cdot 6 + 11 \\cdot 21 = 491$.\n' +
      '  - Hai nhóm kề nhau: $(8 \\cdot 4 + 9 \\cdot 16) + (9 \\cdot 3 + 12 \\cdot 4) + (12 \\cdot 6 + 10 \\cdot 3) + (10 \\cdot 21 + 11 \\cdot 6) = 176 + 75 + 102 + 276 = 629$.\n' +
      '  Suy ra $n(C) = 491 + 629 = 1120$, nên $P = \\dfrac{1120}{2500} = \\dfrac{56}{125} \\ne \\dfrac{58}{125}$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Trong khối năm mặt như hình vẽ, $AD$, $BE$, $CF$ đều vuông góc với mặt phẳng $(ABC)$, $CF = 3$, $AD = 1$, ký hiệu thể tích của khối năm mặt này là $V$, diện tích của $\\Delta ABC$ là $S$, nếu $V = \\dfrac{3S}{2}$, thì $BE$ bằng bao nhiêu?',
    diagramType: 'DE26_SOLID_P3_Q1',
    correctAnswer: '0,5',
    explanation:
      'Chia khối năm mặt thành $3$ tứ diện $ABCF$, $ABDF$, $BDEF$ (hoặc dùng công thức thể tích hình lăng trụ cụt tam giác vuông góc với đáy):\n' +
      '$V = \\dfrac{AD + BE + CF}{3} \\cdot S = \\dfrac{1 + BE + 3}{3} \\cdot S = \\dfrac{4 + BE}{3} \\cdot S$.\n' +
      'Theo giả thiết $V = \\dfrac{3S}{2} \\Rightarrow \\dfrac{4 + BE}{3} = \\dfrac{3}{2} \\Rightarrow 4 + BE = \\dfrac{9}{2} \\Rightarrow BE = \\dfrac{1}{2} = 0,5$.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Với hằng số $k$ ($k > 0$), hàm số $f(x) = \\dfrac{2x - 1}{x^2 + k}$ thỏa mãn điều kiện sau.\n' +
      'Với hai số thực $a, b$, khi $f(a)f(b)$ có giá trị nhỏ nhất là $m$ thì $ab = -2$.\n' +
      'Giá trị của $k + m$ bằng bao nhiêu? (Biết $m$ là hằng số.)',
    correctAnswer: '1,5',
    explanation:
      'Vì $x^2 + k > 0$ với mọi $x$, ta có $f(x) < 0$ khi $x < \\dfrac{1}{2}$ và $f(x) > 0$ khi $x > \\dfrac{1}{2}$.\n' +
      'Đạo hàm: $f\'(x) = \\dfrac{2(x^2 + k) - 2x(2x - 1)}{(x^2 + k)^2} = \\dfrac{-2(x^2 - x - k)}{(x^2 + k)^2}$.\n' +
      'Phương trình $x^2 - x - k = 0$ có hai nghiệm trái dấu $\\alpha < 0 < \\dfrac{1}{2} < \\beta$ với $\\alpha\\beta = -k$.\n' +
      'Hàm số đạt giá trị nhỏ nhất (âm) tại $x = \\alpha$ và đạt giá trị lớn nhất (dương) tại $x = \\beta$. Do đó $f(a)f(b)$ đạt giá trị nhỏ nhất $m = f(\\alpha)f(\\beta)$ khi $\\{a; b\\} = \\{\\alpha; \\beta\\}$.\n' +
      'Suy ra $ab = \\alpha\\beta = -k = -2 \\Rightarrow k = 2$.\n' +
      'Khi $k = 2$: $x^2 - x - 2 = 0 \\Leftrightarrow x = -1$ hoặc $x = 2$. Ta có $f(-1) = -1$ và $f(2) = \\dfrac{1}{2}$, nên $m = (-1) \\cdot \\dfrac{1}{2} = -\\dfrac{1}{2}$.\n' +
      'Vậy $k + m = 2 - \\dfrac{1}{2} = \\dfrac{3}{2} = 1,5$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Như hình vẽ, cho hình chóp tứ giác $P - ABCD$, mặt đáy là hình vuông có cạnh bằng $2$, $\\Delta PAD$ là tam giác vuông cân nhận $AD$ làm cạnh huyền, $AB \\perp (PAD)$. Điểm $E$ di động trên đoạn thẳng $PD$ (không chứa hai mút). Nếu trên đoạn thẳng $AB$ tồn tại điểm $F$ (không chứa hai mút) sao cho hai đường thẳng chéo nhau $PA$ và $EF$ tạo với nhau một góc $30^\\circ$, thì tập giá trị của độ dài đoạn thẳng $PE$ là $(m; n)$ với $m, n \\in \\mathbb{R}$. Tính $m + n$ (làm tròn kết quả đến hàng phần trăm).',
    diagramType: 'DE26_PYRAMID_P3_Q3',
    correctAnswer: '0,82',
    explanation:
      'Gọi $G$ là trung điểm của $AD$. Do $AB \\perp (PAD)$ và $\\Delta PAD$ vuông cân tại $P$ nên $PG \\perp (ABCD)$ và $PG = 1$.\n' +
      'Chọn hệ trục tọa độ $Oxyz$ với gốc $G(0; 0; 0)$, tia $GA$ là $Ox$, tia qua $G$ song song với $AB$ là $Oy$, tia $GP$ là $Oz$.\n' +
      'Khi đó $A(1; 0; 0)$, $D(-1; 0; 0)$, $B(1; 2; 0)$, $P(0; 0; 1)$.\n' +
      'Đặt $F(1; y; 0)$ với $0 < y < 2$ và $\\overrightarrow{DE} = x\\overrightarrow{DP} = (x; 0; x)$ với $0 < x < 1$, suy ra $E(x - 1; 0; x)$.\n' +
      'Ta có $\\overrightarrow{PA} = (1; 0; -1)$, $\\overrightarrow{EF} = (2 - x; y; -x)$, $\\overrightarrow{PE} = (x - 1; 0; x - 1)$.\n' +
      'Góc giữa $PA$ và $EF$ bằng $30^\\circ \\Rightarrow \\left|\\overrightarrow{PA} \\cdot \\overrightarrow{EF}\\right| = |\\overrightarrow{PA}| \\cdot |\\overrightarrow{EF}| \\cos 30^\\circ$\n' +
      '$\\Leftrightarrow 2 = \\sqrt{2} \\cdot \\sqrt{(2 - x)^2 + y^2 + x^2} \\cdot \\dfrac{\\sqrt{3}}{2} \\Leftrightarrow y^2 = \\dfrac{2}{3} - 2(x - 1)^2$.\n' +
      'Để tồn tại $y \\in (0; 2) \\Leftrightarrow 0 < \\dfrac{2}{3} - 2(x - 1)^2 < 4 \\Leftrightarrow (x - 1)^2 < \\dfrac{1}{3}$.\n' +
      'Kết hợp $x \\in (0; 1)$ ta được $(x - 1)^2 \\in \\left(0; \\dfrac{1}{3}\\right)$, suy ra $PE^2 = 2(x - 1)^2 \\in \\left(0; \\dfrac{2}{3}\\right) \\Rightarrow PE \\in \\left(0; \\dfrac{\\sqrt{6}}{3}\\right)$.\n' +
      'Vậy $m + n = 0 + \\dfrac{\\sqrt{6}}{3} \\approx 0,82$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Một chiếc khay hình chữ nhật được chia thành $16$ ngăn nhỏ bằng nhau, xếp thành $4$ hàng và $4$ cột; mỗi ngăn có thể tích đúng $1$ đơn vị khối. Người ta chọn ngẫu nhiên $4$ trong $16$ ngăn (mọi cách chọn đồng khả năng) để đổ đầy chất lỏng (mỗi ngăn được chọn chứa đúng $1$ đơn vị khối), các ngăn còn lại để trống.\n' +
      'Biết rằng hai ngăn được gọi là kề nhau nếu chúng có chung một cạnh. Gọi $p$ là xác suất để $4$ ngăn được đổ đầy chất lỏng thỏa mãn đồng thời hai điều kiện sau:\n' +
      '- Bốn ngăn này liên thông với nhau (từ một ngăn bất kỳ trong nhóm có thể di chuyển sang ngăn bất kỳ khác bằng cách đi qua các ngăn có chung cạnh).\n' +
      '- Không có bất kỳ hàng nào hoặc cột nào chứa từ $3$ ngăn được đổ đầy trở lên.\n' +
      'Tính $910p$.',
    diagramType: 'DE26_TRAY_P3_Q4',
    correctAnswer: '16,5',
    explanation:
      'Số cách chọn ngẫu nhiên $4$ trong $16$ ngăn là $n(\\Omega) = C_{16}^4 = 1820$.\n' +
      'Bốn ô vuông liên thông chung cạnh chỉ có thể tạo thành $5$ dạng tetromino tự do: I, T, L, O và Z/S.\n' +
      'Các dạng I, T, L đều có ít nhất $3$ ô nằm trên cùng một hàng hoặc một cột nên bị loại. Chỉ có dạng O ($2 \\times 2$) và dạng Z/S ($2 \\times 3$ hoặc $3 \\times 2$) thỏa mãn.\n' +
      '• Dạng O (hình vuông $2 \\times 2$): có $3 \\times 3 = 9$ vị trí trên bảng $4 \\times 4$.\n' +
      '• Dạng Z/S trong khung ngang $2 \\times 3$: có $(4 - 2 + 1)(4 - 3 + 1) = 6$ vị trí khung, mỗi khung có $2$ cấu hình (Z và S) $\\Rightarrow 6 \\times 2 = 12$ cách.\n' +
      '• Dạng Z/S trong khung dọc $3 \\times 2$: tương tự có $6 \\times 2 = 12$ cách.\n' +
      'Tổng số kết quả thuận lợi: $n(A) = 9 + 12 + 12 = 33$.\n' +
      'Vậy $p = \\dfrac{33}{1820} \\Rightarrow 910p = \\dfrac{33}{2} = 16,5$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Với các số tự nhiên dương $x_1, x_2, x_3, x_4, x_5, x_6, x_7$, hãy tìm số bộ có thứ tự $(x_1, x_2, x_3, x_4, x_5, x_6, x_7)$ thỏa mãn các điều kiện sau:\n' +
      'a) $x_1 + x_2 + x_3 + x_4 + x_5 + x_6 + x_7 = 13$.\n' +
      'b) $x_4 + x_5 + x_6 + x_7 \\ne 9$.\n' +
      'c) $x_1 + x_2 + x_3 + x_7 \\ne 9$.',
    correctAnswer: '597',
    explanation:
      '• Tổng số bộ $7$ số nguyên dương có tổng bằng $13$ (theo bài toán chia kẹo Euler) là $C_{13 - 1}^{7 - 1} = C_{12}^6 = 924$.\n' +
      '• Số bộ vi phạm điều kiện b): $x_4 + x_5 + x_6 + x_7 = 9$ và $x_1 + x_2 + x_3 = 4$. Số bộ là $C_8^3 \\cdot C_3^2 = 56 \\cdot 3 = 168$.\n' +
      '• Số bộ vi phạm điều kiện c): $x_1 + x_2 + x_3 + x_7 = 9$ và $x_4 + x_5 + x_6 = 4$. Tương tự có $168$ bộ.\n' +
      '• Số bộ vi phạm đồng thời cả b) và c): khi đó $x_1 + x_2 + x_3 = 4$, $x_4 + x_5 + x_6 = 4$ và $x_7 = 13 - 4 - 4 = 5$. Số bộ là $C_3^2 \\cdot C_3^2 = 3 \\cdot 3 = 9$.\n' +
      'Theo nguyên lý bù trừ, số bộ thỏa mãn yêu cầu là $924 - 168 - 168 + 9 = 597$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Với số thực dương $t$, đường thẳng $y = -x + t$ cắt hai đường cong $y = e^x$ và $y = \\ln x$ lần lượt tại $A$ và $B$. Gọi $f(t)$ là diện tích tam giác $OAB$, trong đó $O$ là gốc tọa độ. Biết rằng khi $t = a$ thì góc $\\angle AOB$ có số đo nhỏ nhất. Giá trị của $f\'(a)$ bằng bao nhiêu? (làm tròn kết quả đến hàng phần trăm)',
    diagramType: 'DE26_CURVES_P3_Q6',
    correctAnswer: '1,72',
    explanation:
      'Gọi hoành độ điểm $A$ là $s$, khi đó $A(s; e^s)$ và $e^s + s = t$ (1).\n' +
      'Do $y = e^x$, $y = \\ln x$ và $y = -x + t$ đều đối xứng nhau qua đường thẳng $y = x$, nên $B(e^s; s)$ đối xứng với $A$ qua $y = x$.\n' +
      'Trung điểm $M$ của $AB$ là giao điểm của $y = -x + t$ và $y = x$, nên $M\\left(\\dfrac{t}{2}; \\dfrac{t}{2}\\right)$ và $OM \\perp AB$.\n' +
      'Ta có $AB = \\sqrt{2}(e^s - s)$ (vì $e^s > s$ với mọi $s$) và $OM = \\dfrac{\\sqrt{2}}{2}t = \\dfrac{\\sqrt{2}}{2}(e^s + s)$.\n' +
      'Diện tích tam giác $OAB$ là $f(t) = \\dfrac{1}{2}AB \\cdot OM = \\dfrac{1}{2}(e^{2s} - s^2)$.\n' +
      'Từ (1), lấy đạo hàm theo $t$: $(e^s + 1)\\dfrac{ds}{dt} = 1 \\Rightarrow \\dfrac{ds}{dt} = \\dfrac{1}{e^s + 1}$.\n' +
      'Suy ra $f\'(t) = (e^{2s} - s)\\dfrac{ds}{dt} = \\dfrac{e^{2s} - s}{e^s + 1}$.\n' +
      'Góc $\\angle AOB$ đạt nhỏ nhất khi $OA$ tiếp xúc với đồ thị $y = e^x$ tại $A$, tức là $\\dfrac{e^s}{s} = e^s \\Rightarrow s = 1$.\n' +
      'Vậy $f\'(a) = \\dfrac{e^2 - 1}{e + 1} = e - 1 \\approx 1,72$.',
  },
];
