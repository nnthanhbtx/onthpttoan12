import { Question } from '../types';

export const QUESTIONS_DE18: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian $Oxyz$, cho điểm $M(1; 2; 3)$. Tìm tọa độ hình chiếu của $M$ lên trục $Ox$.',
    options: [
      { key: 'A', text: '$(2; 0; 0)$.' },
      { key: 'B', text: '$(0; 2; 3)$.' },
      { key: 'C', text: '$(3; 0; 0)$.' },
      { key: 'D', text: '$(1; 0; 0)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Hình chiếu vuông góc của điểm $M(x_0; y_0; z_0)$ lên trục $Ox$ có tọa độ là $(x_0; 0; 0)$.\n' +
      'Với $M(1; 2; 3)$, tọa độ hình chiếu của $M$ lên trục $Ox$ là $(1; 0; 0)$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho dãy số $a_n$ có số hạng tổng quát $a_n = kn^2 - n - 2$. Nếu $a_n$ là dãy số tăng thì tập giá trị của $k$ là',
    options: [
      { key: 'A', text: '$(1; +\\infty)$.' },
      { key: 'B', text: '$(0; +\\infty)$.' },
      { key: 'C', text: '$\\left(\\dfrac{1}{2}; +\\infty\\right)$.' },
      { key: 'D', text: '$\\left(\\dfrac{1}{3}; +\\infty\\right)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Dãy số $(a_n)$ là dãy số tăng khi và chỉ khi $a_{n+1} - a_n > 0$ với mọi $n \\in \\mathbb{N}^*$.\n' +
      'Ta có: $a_{n+1} - a_n = [k(n+1)^2 - (n+1) - 2] - (kn^2 - n - 2) = k(2n + 1) - 1$.\n' +
      'Yêu cầu bài toán $\\Leftrightarrow k(2n + 1) > 1 \\Leftrightarrow k > \\dfrac{1}{2n + 1}$, $\\forall n \\in \\mathbb{N}^*$.\n' +
      'Vì $\\max_{n \\ge 1} \\dfrac{1}{2n + 1} = \\dfrac{1}{3}$ (khi $n = 1$) nên $k > \\dfrac{1}{3}$, tức $k \\in \\left(\\dfrac{1}{3}; +\\infty\\right)$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ tọa độ $Oxyz$, cho các điểm $A(1; 3; 2)$, $B(1; 0; 1)$, $C(5; -3; 2)$. Biết rằng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 2m$. Giá trị của $m$ là',
    options: [
      { key: 'A', text: '$m = -9$.' },
      { key: 'B', text: '$m = -18$.' },
      { key: 'C', text: '$m = 18$.' },
      { key: 'D', text: '$m = 9$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Ta có $\\overrightarrow{AB} = (0; -3; -1)$ và $\\overrightarrow{AC} = (4; -6; 0)$.\n' +
      'Suy ra $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0 \\cdot 4 + (-3)(-6) + (-1) \\cdot 0 = 18$.\n' +
      'Do đó $2m = 18 \\Leftrightarrow m = 9$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Biết các hàm số ① $y = \\log_a x$; ② $y = \\log_b x$; ③ $y = \\log_c x$; ④ $y = \\log_d x$ có đồ thị phác họa như hình vẽ. Khi đó, bất đẳng thức nào sau đây đúng?',
    diagramType: 'DE18_GRAPH_P1_Q4',
    options: [
      { key: 'A', text: '$a + c < b + a$.' },
      { key: 'B', text: '$a + d < b + c$.' },
      { key: 'C', text: '$b + c < a + d$.' },
      { key: 'D', text: '$b + d < a + c$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Quan sát đồ thị các hàm số logarit:\n' +
      '• Các đồ thị ①, ② đồng biến nên $a > 1$, $b > 1$; các đồ thị ③, ④ nghịch biến nên $0 < c < 1$, $0 < d < 1$.\n' +
      '• Xét đường thẳng $y = 1$ cắt các đồ thị lần lượt tại hoành độ $x = c, d, a, b$ theo thứ tự từ trái sang phải, suy ra $0 < c < d < 1 < a < b$.\n' +
      '• Vì $c < b$ nên cộng hai vế với $a$ ta luôn có $a + c < b + a$ (phương án A đúng).',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Đường cong trong hình vẽ bên là đồ thị hàm số nào trong các hàm số được cho bởi các phương án $A$, $B$, $C$, $D$ dưới đây?',
    diagramType: 'DE18_GRAPH_P1_Q5',
    options: [
      { key: 'A', text: '$y = \\dfrac{2x - 1}{x - 1}$.' },
      { key: 'B', text: '$y = \\dfrac{x + 1}{x - 1}$.' },
      { key: 'C', text: '$y = \\dfrac{2x - 2}{2x + 1}$.' },
      { key: 'D', text: '$y = \\dfrac{-x + 1}{x + 1}$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Từ hình vẽ, đồ thị hàm số có:\n' +
      '• Tiệm cận đứng $x = 1$ và tiệm cận ngang $y = 1$.\n' +
      '• Đi qua hai điểm $(-1; 0)$ và $(0; -1)$.\n' +
      'Trong bốn phương án, chỉ có hàm số $y = \\dfrac{x + 1}{x - 1}$ thỏa mãn tất cả các tính chất trên.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Thời gian truy cập Internet mỗi buổi tối của một số học sinh được cho trong bảng sau:\nTứ phân vị thứ ba $Q_3$ của mẫu số liệu ghép nhóm trên bằng',
    diagramType: 'DE18_TABLE_P1_Q6',
    options: [
      { key: 'A', text: '$20$.' },
      { key: 'B', text: '$21$.' },
      { key: 'C', text: '$18,1$.' },
      { key: 'D', text: '$15,25$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Cỡ mẫu là $n = 3 + 12 + 15 + 24 + 2 = 56$.\n' +
      'Ta có $\\dfrac{3n}{4} = \\dfrac{3 \\cdot 56}{4} = 42$. Tần số tích lũy các nhóm lần lượt là $3; 15; 30; 54; 56$.\n' +
      'Nhóm chứa tứ phân vị thứ ba $Q_3$ là $[18,5; 21,5)$.\n' +
      'Suy ra $Q_3 = 18,5 + \\dfrac{42 - 30}{24} \\cdot (21,5 - 18,5) = 18,5 + 1,5 = 20$.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Tập nghiệm của bất phương trình $\\log_3(x - 3) \\le 2$ chứa bao nhiêu số nguyên?',
    options: [
      { key: 'A', text: '$7$.' },
      { key: 'B', text: '$9$.' },
      { key: 'C', text: '$6$.' },
      { key: 'D', text: 'Vô số.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Điều kiện: $x - 3 > 0 \\Leftrightarrow x > 3$.\n' +
      'Vì cơ số $3 > 1$ nên $\\log_3(x - 3) \\le 2 \\Leftrightarrow x - 3 \\le 3^2 = 9 \\Leftrightarrow x \\le 12$.\n' +
      'Kết hợp điều kiện ta được $3 < x \\le 12$.\n' +
      'Các nghiệm nguyên là $x \\in \\{4; 5; 6; 7; 8; 9; 10; 11; 12\\}$, có tất cả $9$ số nguyên.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ xác định trên $\\mathbb{R}$, có bảng biến thiên như hình vẽ dưới đây. Hàm số $y = f(x)$ nghịch biến trên khoảng nào trong các khoảng sau?',
    diagramType: 'DE18_BBT_P1_Q8',
    options: [
      { key: 'A', text: '$(0; 1)$.' },
      { key: 'B', text: '$(20; 22)$.' },
      { key: 'C', text: '$(0; +\\infty)$.' },
      { key: 'D', text: '$(2; +\\infty)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Dựa vào bảng biến thiên, $f\'(x) < 0$ trên các khoảng $(-\\infty; 0)$ và $(1; +\\infty)$ nên hàm số nghịch biến trên $(1; +\\infty)$.\n' +
      'Vì $(2; +\\infty) \\subset (1; +\\infty)$ nên hàm số nghịch biến trên khoảng $(2; +\\infty)$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Mỗi ngày bác Hương đều đi bộ để rèn luyện sức khoẻ. Quãng đường đi bộ mỗi ngày (đơn vị: km) của bác Hương trong $20$ ngày được thống kê lại ở bảng sau:\nPhương sai của mẫu số liệu ghép nhóm bằng bao nhiêu (kết quả làm tròn đến hàng phần trăm)?',
    diagramType: 'DE18_TABLE_P1_Q9',
    options: [
      { key: 'A', text: '$0,13$.' },
      { key: 'B', text: '$0,36$.' },
      { key: 'C', text: '$11,62$.' },
      { key: 'D', text: '$3,39$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Giá trị đại diện của các nhóm lần lượt là: $2,85$; $3,15$; $3,45$; $3,75$; $4,05$.\n' +
      'Số trung bình: $\\bar{x} = \\dfrac{3 \\cdot 2,85 + 6 \\cdot 3,15 + 5 \\cdot 3,45 + 4 \\cdot 3,75 + 2 \\cdot 4,05}{20} = \\dfrac{67,8}{20} = 3,39$.\n' +
      'Phương sai của mẫu số liệu ghép nhóm:\n' +
      '$s^2 = \\dfrac{3(2,85 - 3,39)^2 + 6(3,15 - 3,39)^2 + 5(3,45 - 3,39)^2 + 4(3,75 - 3,39)^2 + 2(4,05 - 3,39)^2}{20} = 0,1314 \\approx 0,13$.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong hình chóp cụt tứ giác đều $ABCD.A_1B_1C_1D_1$, cạnh đáy trên bằng $2$, cạnh đáy dưới bằng $4$. Nếu góc nhị diện giữa mặt bên và mặt đáy bằng $60^\\circ$ thì diện tích xung quanh của hình chóp cụt bằng',
    options: [
      { key: 'A', text: '$8$.' },
      { key: 'B', text: '$12$.' },
      { key: 'C', text: '$24$.' },
      { key: 'D', text: '$48$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Hình chiếu của trung đoạn $d$ (chiều cao mặt bên) lên mặt phẳng đáy dưới có độ dài bằng $\\dfrac{4 - 2}{2} = 1$.\n' +
      'Vì góc nhị diện giữa mặt bên và mặt đáy bằng $60^\\circ$ nên $\\cos 60^\\circ = \\dfrac{1}{d} \\Rightarrow d = \\dfrac{1}{\\frac{1}{2}} = 2$.\n' +
      'Mỗi mặt bên là hình thang cân có hai đáy $2, 4$ và chiều cao $d = 2$ nên diện tích một mặt bên là $S_1 = \\dfrac{(2 + 4) \\cdot 2}{2} = 6$.\n' +
      'Diện tích xung quanh của hình chóp cụt là $S_{xq} = 4 \\cdot 6 = 24$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Hàm số $f(x)$ có đạo hàm $f\'(x) = x^2(x - 1)(x - 2)^3$, $\\forall x \\in \\mathbb{R}$. Hàm số $f(x)$ có bao nhiêu điểm cực đại?',
    options: [
      { key: 'A', text: '$2$.' },
      { key: 'B', text: '$0$.' },
      { key: 'C', text: '$1$.' },
      { key: 'D', text: '$3$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Phương trình $f\'(x) = 0$ có các nghiệm:\n' +
      '• $x = 0$ (bội chẵn $2$, $f\'(x)$ không đổi dấu).\n' +
      '• $x = 1$ (bội lẻ $1$, $f\'(x)$ đổi dấu từ dương sang âm $\\Rightarrow$ điểm cực đại).\n' +
      '• $x = 2$ (bội lẻ $3$, $f\'(x)$ đổi dấu từ âm sang dương $\\Rightarrow$ điểm cực tiểu).\n' +
      'Vậy hàm số có duy nhất $1$ điểm cực đại.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Biết $\\sin\\alpha \\sin\\left(\\alpha + \\dfrac{\\pi}{6}\\right) = \\cos\\alpha \\sin\\left(\\dfrac{\\pi}{3} - \\alpha\\right)$, khi đó $\\tan\\left(2\\alpha + \\dfrac{\\pi}{4}\\right) =$',
    options: [
      { key: 'A', text: '$2 - \\sqrt{3}$.' },
      { key: 'B', text: '$-2 - \\sqrt{3}$.' },
      { key: 'C', text: '$2 + \\sqrt{3}$.' },
      { key: 'D', text: '$-2 + \\sqrt{3}$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $\\sin\\left(\\dfrac{\\pi}{3} - \\alpha\\right) = \\cos\\left(\\dfrac{\\pi}{2} - \\left(\\dfrac{\\pi}{3} - \\alpha\\right)\\right) = \\cos\\left(\\alpha + \\dfrac{\\pi}{6}\\right)$.\n' +
      'Đẳng thức đã cho trở thành:\n' +
      '$\\cos\\alpha\\cos\\left(\\alpha + \\dfrac{\\pi}{6}\\right) - \\sin\\alpha\\sin\\left(\\alpha + \\dfrac{\\pi}{6}\\right) = 0 \\Leftrightarrow \\cos\\left(2\\alpha + \\dfrac{\\pi}{6}\\right) = 0$.\n' +
      'Suy ra $2\\alpha + \\dfrac{\\pi}{6} = \\dfrac{\\pi}{2} + k\\pi \\Leftrightarrow 2\\alpha = \\dfrac{\\pi}{3} + k\\pi$ ($k \\in \\mathbb{Z}$).\n' +
      'Do đó $\\tan\\left(2\\alpha + \\dfrac{\\pi}{4}\\right) = \\tan\\left(\\dfrac{\\pi}{3} + \\dfrac{\\pi}{4} + k\\pi\\right) = \\dfrac{\\sqrt{3} + 1}{1 - \\sqrt{3}} = -2 - \\sqrt{3}$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Khi $0 < a < 1$, xét hàm số $f(x) = \\log_a x$. (Biết $x > 0, y > 0$.)',
    statements: [
      {
        key: 'a',
        text: '$f\\left(\\dfrac{x}{a}\\right) = f(x) - 1$.',
        correct: true,
      },
      {
        key: 'b',
        text: '$f(x) + f\\left(\\dfrac{1}{x}\\right) = 1$.',
        correct: false,
      },
      {
        key: 'c',
        text: '$f\\left(\\dfrac{x + y}{2}\\right) \\le \\dfrac{f(x) + f(y)}{2}$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Trong hóa học, độ $\\text{pH}$ của một dung dịch được xác định xấp xỉ bởi hàm số $f(x) = \\log_a x$ (với $a = 0,1$ và $x > 0$ là nồng độ ion $H^+$ tính bằng $\\text{mol/L}$). Khi nồng độ ion $H^+$ trong dung dịch tăng lên $100$ lần thì độ $\\text{pH}$ của dung dịch giảm đi $2$ đơn vị.',
        correct: true,
      },
    ],
    explanation:
      'a) Đúng. $f\\left(\\dfrac{x}{a}\\right) = \\log_a\\dfrac{x}{a} = \\log_a x - \\log_a a = f(x) - 1$.\n' +
      'b) Sai. $f(x) + f\\left(\\dfrac{1}{x}\\right) = \\log_a x + \\log_a(x^{-1}) = \\log_a 1 = 0 \\ne 1$.\n' +
      'c) Đúng. Theo bất đẳng thức Cô-si: $\\dfrac{x + y}{2} \\ge \\sqrt{xy}$. Vì $0 < a < 1$ nên hàm số $y = \\log_a t$ nghịch biến trên $(0; +\\infty)$, suy ra $f\\left(\\dfrac{x + y}{2}\\right) \\le \\log_a\\sqrt{xy} = \\dfrac{\\log_a x + \\log_a y}{2} = \\dfrac{f(x) + f(y)}{2}$.\n' +
      'd) Đúng. Với $a = 0,1$, ta có $f(100x) = \\log_{0,1}(100x) = \\log_{0,1}(100) + \\log_{0,1} x = -2 + f(x)$, nên độ $\\text{pH}$ giảm đi $2$ đơn vị.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Cho khối chóp cụt đứng $ABCD.EFGH$ có hai đáy $ABCD$, $EFGH$ là các hình chữ nhật nằm trong hai mặt phẳng song song và cách nhau $5$ đơn vị. Diện tích hình chữ nhật $EFGH$ bằng $4$ lần diện tích hình chữ nhật $ABCD$.\n' +
      'Chọn hệ trục tọa độ $Oxyz$ như hình vẽ, trong đó $A(0; 0; 0)$, $B(4; 0; 0)$, $C(4; 6; 0)$, $D(0; 6; 0)$.\n' +
      'Gọi $M, M\'$ lần lượt là tâm của hai hình chữ nhật $ABCD$, $EFGH$ và $S$ là đỉnh của khối chóp ban đầu.',
    diagramType: 'DE18_FRUSTUM_P2_Q2',
    statements: [
      {
        key: 'a',
        text: '$M(2; 3; 0)$ và $M\'(2; 3; 5)$.',
        correct: true,
      },
      {
        key: 'b',
        text: '$F(6; -3; 5)$.',
        correct: true,
      },
      {
        key: 'c',
        text: '$S(2; 3; -10)$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Thể tích khối chóp cụt $ABCD.EFGH$ bằng $280$ đơn vị thể tích.',
        correct: true,
      },
    ],
    explanation:
      'a) Đúng. $M$ là trung điểm $AC$ nên $M(2; 3; 0)$. Do chóp cụt đứng và hai đáy cách nhau $5$ đơn vị nên $M\'(2; 3; 5)$.\n' +
      'c) Sai. Vì $S_{EFGH} = 4 S_{ABCD}$ nên tỉ số đồng dạng là $k = 2$, suy ra $\\overrightarrow{SM\'} = 2\\overrightarrow{SM}$.\n' +
      'Đặt $S(2; 3; z_S)$, ta có $5 - z_S = 2(0 - z_S) \\Leftrightarrow z_S = -5 \\Rightarrow S(2; 3; -5)$.\n' +
      'b) Đúng. Vì $\\overrightarrow{SF} = 2\\overrightarrow{SB}$ nên $F = 2B - S = (2 \\cdot 4 - 2; 2 \\cdot 0 - 3; 2 \\cdot 0 - (-5)) = (6; -3; 5)$.\n' +
      'd) Đúng. Ta có $S_{ABCD} = 4 \\cdot 6 = 24$, $S_{EFGH} = 4 \\cdot 24 = 96$, chiều cao $h = 5$.\n' +
      'Thể tích khối chóp cụt là $V = \\dfrac{5}{3}(24 + 96 + \\sqrt{24 \\cdot 96}) = \\dfrac{5}{3}(120 + 48) = 280$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Xét chuyển động của một tàu lượn trên đoạn đường ray có hình dạng một phần đồ thị của hàm số $y = f(x) = \\dfrac{135x - x^2 - x^3}{200}$ ($x \\ge 0$), trong đó $x$ là khoảng cách theo phương ngang kể từ điểm $A$, $y$ là độ cao tương ứng của tàu lượn so với phương ngang $AB$. Chọn hệ trục tọa độ $Oxy$ như hình vẽ (đơn vị trên mỗi trục là $10\\text{m}$). Các kết quả được làm tròn đến hàng đơn vị.',
    diagramType: 'DE18_ROLLERCOASTER_P2_Q3',
    statements: [
      {
        key: 'a',
        text: 'Độ dài đoạn $AB$ bằng $111\\text{m}$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Hàm số $y = f(x)$ đạt cực trị tại $x_0 = \\dfrac{\\sqrt{406} - 1}{3}$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Độ cao lớn nhất của tàu lượn so với phương ngang $AB$ là $64\\text{m}$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Khi tàu lượn đi qua điểm $A$, tiếp tuyến của quỹ đạo tại $A$ hợp với phương ngang $AB$ một góc $\\alpha \\approx 34^\\circ$.',
        correct: true,
      },
    ],
    explanation:
      'a) Đúng. Xét $f(x) = 0$ với $x > 0 \\Leftrightarrow x^2 + x - 135 = 0 \\Leftrightarrow x_B = \\dfrac{-1 + \\sqrt{541}}{2} \\approx 11,13$.\n' +
      'Vì mỗi đơn vị trên trục ứng với $10\\text{m}$ nên $AB = 10x_B \\approx 111,3\\text{m} \\approx 111\\text{m}$.\n' +
      'b) Đúng. $f\'(x) = \\dfrac{135 - 2x - 3x^2}{200} = 0 \\Leftrightarrow 3x^2 + 2x - 135 = 0$. Với $x \\ge 0$, nghiệm duy nhất là $x_0 = \\dfrac{\\sqrt{406} - 1}{3} \\approx 6,383$.\n' +
      'c) Sai. Độ cao lớn nhất là $10 \\cdot f(x_0) \\approx 10 \\cdot 2,8045 \\approx 28\\text{m} \\ne 64\\text{m}$.\n' +
      'd) Đúng. Hệ số góc tiếp tuyến tại $A(0; 0)$ là $f\'(0) = \\dfrac{135}{200} = 0,675 \\Rightarrow \\alpha = \\arctan(0,675) \\approx 34,02^\\circ \\approx 34^\\circ$.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Phòng quản lí đào tạo trường Đại học Kinh tế quốc dân thống kê số giờ làm thêm của một nhóm sinh viên năm thứ tư của trường thu được kết quả như bảng sau:',
    diagramType: 'DE18_TABLE_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Số giờ làm thêm trung bình của nhóm sinh viên trên trong một tuần là $16,5$ giờ.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Tứ phân vị thứ ba là $15,65$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Nhóm chứa trung vị là $[15; 18)$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Chọn ngẫu nhiên $3$ sinh viên trong nhóm để khảo sát chuyên sâu. Xác suất để chọn được $3$ sinh viên có số giờ làm thêm thuộc $3$ nhóm khác nhau là $\\dfrac{76}{115}$.',
        correct: false,
      },
    ],
    explanation:
      'Cỡ mẫu $n = 6 + 12 + 4 + 2 + 1 = 25$. Giá trị đại diện các nhóm: $10,5$; $13,5$; $16,5$; $19,5$; $22,5$.\n' +
      'a) Sai. Số giờ trung bình: $\\bar{x} = \\dfrac{6\\cdot 10,5 + 12\\cdot 13,5 + 4\\cdot 16,5 + 2\\cdot 19,5 + 1\\cdot 22,5}{25} = \\dfrac{352,5}{25} = 14,1$ (giờ) $\\ne 16,5$.\n' +
      'b) Sai. $\\dfrac{3n}{4} = 18,75$, nhóm chứa $Q_3$ là $[15; 18)$ nên $Q_3 = 15 + \\dfrac{18,75 - 18}{4} \\cdot 3 = 15,5625 \\ne 15,65$.\n' +
      'c) Sai. $\\dfrac{n}{2} = 12,5$. Tần số tích lũy là $6; 18; 22; 24; 25$ nên nhóm chứa trung vị là $[12; 15)$, không phải $[15; 18)$.\n' +
      'd) Sai. Số cách chọn $3$ sinh viên bất kì: $C_{25}^3 = 2300$.\n' +
      'Số cách chọn $3$ sinh viên thuộc $3$ nhóm khác nhau là tổng tích các bộ ba tần số: $6\\cdot 12\\cdot 4 + 6\\cdot 12\\cdot 2 + 6\\cdot 12\\cdot 1 + 6\\cdot 4\\cdot 2 + 6\\cdot 4\\cdot 1 + 6\\cdot 2\\cdot 1 + 12\\cdot 4\\cdot 2 + 12\\cdot 4\\cdot 1 + 12\\cdot 2\\cdot 1 + 4\\cdot 2\\cdot 1 = 764$.\n' +
      'Xác suất đúng là $\\dfrac{764}{2300} = \\dfrac{191}{575} \\ne \\dfrac{76}{115}$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Trong một lớp học có số học sinh bằng số bàn, các bàn được phân biệt theo vị trí và mỗi bàn chỉ có một học sinh ngồi. Với một nhóm học sinh đã được chọn trước, xét số cách xếp các học sinh trong nhóm đó vào các bàn của lớp. Biết rằng tổng số cách xếp một nhóm gồm $5$ học sinh và số cách xếp một nhóm gồm $6$ học sinh bằng $81$ lần số cách xếp một nhóm gồm $4$ học sinh.\nHỏi lớp học có bao nhiêu học sinh?',
    correctAnswer: '13',
    explanation:
      'Gọi $n$ ($n \\in \\mathbb{N}, n \\ge 6$) là số học sinh (cũng là số bàn) của lớp.\n' +
      'Số cách xếp một nhóm $k$ học sinh đã chọn trước vào $n$ bàn phân biệt là $A_n^k$.\n' +
      'Theo đề bài: $A_n^5 + A_n^6 = 81 A_n^4$.\n' +
      'Chia cả hai vế cho $A_n^4 > 0$, ta được:\n' +
      '$(n - 4) + (n - 4)(n - 5) = 81 \\Leftrightarrow (n - 4)(1 + n - 5) = 81 \\Leftrightarrow (n - 4)^2 = 81$.\n' +
      'Vì $n \\ge 6$ nên $n - 4 = 9 \\Leftrightarrow n = 13$. Vậy lớp học có $13$ học sinh.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Cho hàm số $y = f(x) = -x^3 + 3x^2 - 4$ có đồ thị là $(C)$. Đường thẳng đi qua hai điểm cực trị của $(C)$ là đồ thị hàm số $g(x) = ax + b$. Gọi $M, m$ lần lượt là giá trị lớn nhất nhỏ nhất của hàm $h(x) = \\sqrt{-x(ax + b)}$. Tính giá trị $\\sqrt{8}(300M - 20m)$. (Trích THPT Chuyên Lê Thánh Tông Đà Nẵng 2026)',
    correctAnswer: '1200',
    explanation:
      'Ta có $f\'(x) = -3x^2 + 6x = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$.\n' +
      'Hai điểm cực trị của $(C)$ là $(0; -4)$ và $(2; 0)$.\n' +
      'Đường thẳng đi qua hai điểm cực trị có phương trình $y = g(x) = 2x - 4$, suy ra $a = 2, b = -4$.\n' +
      'Khi đó $h(x) = \\sqrt{-x(2x - 4)} = \\sqrt{-2x^2 + 4x}$ xác định trên $[0; 2]$.\n' +
      'Ta có $-2x^2 + 4x = 2 - 2(x - 1)^2 \\in [0; 2]$ với mọi $x \\in [0; 2]$, suy ra $M = \\sqrt{2}$ (tại $x = 1$) và $m = 0$ (tại $x = 0$ hoặc $x = 2$).\n' +
      'Vậy $\\sqrt{8}(300M - 20m) = 2\\sqrt{2}(300\\sqrt{2} - 0) = 1200$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Như hình vẽ, cho hình bình hành $ABCD$ có $AB = 20$. Gấp hình này theo đường chéo $BD$. Khi đó, nếu diện tích tam giác $EBC$ bằng $\\dfrac{1}{5}$ diện tích hình bình hành $ABCD$, đồng thời độ dài $CE$, $EB$, $BD$ theo thứ tự lập thành một cấp số nhân, hãy tìm độ dài $AD$.',
    diagramType: 'DE18_PARALLELOGRAM_P3_Q3',
    correctAnswer: '13,6',
    explanation:
      'Gọi $E = A\'B \\cap CD$. Do tính đối xứng qua phép gấp theo đường chéo $BD$ và $AB \\parallel CD$, ta có:\n' +
      '$\\widehat{EBD} = \\widehat{ABD} = \\widehat{CDB} = \\widehat{EDB} \\Rightarrow \\triangle EBD$ cân tại $E$, nên $EB = ED$.\n' +
      'Ta có $S_{\\triangle DBC} = \\dfrac{1}{2} S_{ABCD}$ và $S_{\\triangle EBC} = \\dfrac{1}{5} S_{ABCD} \\Rightarrow \\dfrac{CE}{CD} = \\dfrac{S_{\\triangle EBC}}{S_{\\triangle DBC}} = \\dfrac{2}{5}$.\n' +
      'Vì $CD = AB = 20$ nên $CE = \\dfrac{2}{5} \\cdot 20 = 8$, suy ra $EB = ED = 20 - 8 = 12$.\n' +
      'Vì $CE, EB, BD$ lập thành cấp số nhân nên $BD = \\dfrac{EB^2}{CE} = \\dfrac{12^2}{8} = 18$.\n' +
      'Trong tam giác cân $EBD$ có $EB = ED = 12, BD = 18$: $\\cos\\widehat{BDC} = \\cos\\widehat{EDB} = \\dfrac{BD/2}{ED} = \\dfrac{9}{12} = \\dfrac{3}{4}$.\n' +
      'Áp dụng định lí côsin trong $\\triangle BCD$:\n' +
      '$BC^2 = BD^2 + CD^2 - 2 \\cdot BD \\cdot CD \\cdot \\cos\\widehat{BDC} = 18^2 + 20^2 - 2 \\cdot 18 \\cdot 20 \\cdot \\dfrac{3}{4} = 184$.\n' +
      'Vậy $AD = BC = \\sqrt{184} = 2\\sqrt{46} \\approx 13,6$ (hoặc $13,56$).',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Như hình vẽ, trong một hình cầu có bán kính bằng $5$, người ta nội tiếp một khối được tạo bởi hai hình nón bằng nhau, có chung đỉnh là tâm $O$ của hình cầu.\nKhi tổng thể tích $V$ của hai hình nón đạt giá trị lớn nhất, biết $h$ là tổng chiều cao của hai hình nón. Giá trị của $h$ bằng bao nhiêu?',
    diagramType: 'DE18_SPHERE_CONES_P3_Q4',
    correctAnswer: '5,77',
    explanation:
      'Gọi chiều cao của mỗi hình nón là $x = \\dfrac{h}{2}$ ($0 < x < 5$).\n' +
      'Bán kính đáy của mỗi hình nón là $r = \\sqrt{R^2 - x^2} = \\sqrt{25 - x^2}$.\n' +
      'Tổng thể tích hai hình nón bằng nhau là:\n' +
      '$V(x) = 2 \\cdot \\dfrac{1}{3}\\pi r^2 x = \\dfrac{2\\pi}{3}(25x - x^3)$.\n' +
      'Đạo hàm: $V\'(x) = \\dfrac{2\\pi}{3}(25 - 3x^2) = 0 \\Leftrightarrow x = \\dfrac{5}{\\sqrt{3}} = \\dfrac{5\\sqrt{3}}{3}$ (thỏa mãn $0 < x < 5$).\n' +
      'Khi $V$ đạt giá trị lớn nhất, tổng chiều cao của hai hình nón là $h = 2x = \\dfrac{10\\sqrt{3}}{3} \\approx 5,77$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Trong không gian với hệ trục tọa độ $Oxyz$ (đơn vị: $\\text{m}$), cho tứ giác $ABCD$ nằm trong mặt phẳng $(Oxy)$, với $AB = BC = 3$, $CD = 1$, $AD = \\sqrt{5}$, $\\angle ADC = 90^\\circ$.\n' +
      'Gọi $O$ là trung điểm của $AC$; các véc-tơ $\\overrightarrow{OB}$, $\\overrightarrow{OA}$ theo thứ tự cùng hướng với các véc-tơ $\\vec{i}$, $\\vec{j}$ và trục $Oz$ vuông góc với mặt phẳng $(ABC)$.\n' +
      'Gấp tam giác $ACD$ theo đường thẳng $AC$ sao cho điểm $D$ chuyển thành điểm $D\'$ trong không gian. Gọi $\\theta$ là góc giữa hai đường thẳng $AC$ và $BD\'$. Giá trị lớn nhất của $\\cos\\theta$ bằng___',
    diagramType: 'DE18_QUAD_FOLD_P3_Q5',
    correctAnswer: '0,41',
    explanation:
      'Trong tam giác vuông $ADC$: $AC = \\sqrt{CD^2 + AD^2} = \\sqrt{1 + 5} = \\sqrt{6} \\Rightarrow OA = OC = \\dfrac{\\sqrt{6}}{2}$.\n' +
      'Tam giác $ABC$ cân tại $B$ ($AB = BC = 3$) nên $OB \\perp AC$ và $OB = \\sqrt{3^2 - \\left(\\dfrac{\\sqrt{6}}{2}\\right)^2} = \\dfrac{\\sqrt{30}}{2}$.\n' +
      'Do đó $A\\left(0; \\dfrac{\\sqrt{6}}{2}; 0\\right)$, $C\\left(0; -\\dfrac{\\sqrt{6}}{2}; 0\\right)$, $B\\left(\\dfrac{\\sqrt{30}}{2}; 0; 0\\right)$.\n' +
      'Gọi $H$ là hình chiếu của $D$ lên $AC$: $CH = \\dfrac{CD^2}{AC} = \\dfrac{1}{\\sqrt{6}}$, $DH = \\dfrac{CD \\cdot AD}{AC} = \\dfrac{\\sqrt{30}}{6}$.\n' +
      'Tung độ của $H$ là $y_H = -\\dfrac{\\sqrt{6}}{2} + \\dfrac{1}{\\sqrt{6}} = -\\dfrac{\\sqrt{6}}{3}$.\n' +
      'Khi gấp quanh $AC$, $D\'$ chạy trên đường tròn tâm $H\\left(0; -\\dfrac{\\sqrt{6}}{3}; 0\\right)$ bán kính $r = \\dfrac{\\sqrt{30}}{6}$ trong mặt phẳng $y = -\\dfrac{\\sqrt{6}}{3}$:\n' +
      '$D\'\\left(r\\cos\\varphi; -\\dfrac{\\sqrt{6}}{3}; r\\sin\\varphi\\right)$.\n' +
      'Đường thẳng $AC$ có véc-tơ chỉ phương $\\vec{j} = (0; 1; 0)$, suy ra $\\cos\\theta = \\dfrac{|\\overrightarrow{BD\'} \\cdot \\vec{j}|}{BD\'} = \\dfrac{\\left|-\\dfrac{\\sqrt{6}}{3}\\right|}{BD\'} = \\dfrac{\\sqrt{6}}{3 \\cdot BD\'}$.\n' +
      'Ta có $BD\'^2 = \\left(r\\cos\\varphi - \\dfrac{\\sqrt{30}}{2}\\right)^2 + \\dfrac{2}{3} + r^2\\sin^2\\varphi \\ge \\left(\\dfrac{\\sqrt{30}}{2} - \\dfrac{\\sqrt{30}}{6}\\right)^2 + \\dfrac{2}{3} = \\dfrac{10}{3} + \\dfrac{2}{3} = 4 \\Rightarrow BD\' \\ge 2$.\n' +
      'Vậy giá trị lớn nhất của $\\cos\\theta$ là $\\dfrac{\\sqrt{6}}{6} \\approx 0,41$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Hình dưới đây cho thấy bảng hộp thư của một chung cư có $8$ căn hộ.\n' +
      'Người đưa thư đã để tổng cộng $5$ bức thư thuộc về $5$ căn hộ lên trên các hộp thư. Sau khi nhân viên chung cư bỏ các thư vào các hộp của căn hộ số $1$, $2$, $3$, $4$ và $5$, anh có cuộc trò chuyện sau với quản lý chung cư.\n' +
      'Quản lý: “Anh đã bỏ nhầm thư vào ba hộp. Hai hộp đáng lẽ có thư thì vẫn còn trống”.\n' +
      'Nhân viên: “Tôi sẽ sửa ngay”.\n' +
      'Quản lý: “Ngoài ra, anh đã bỏ bức thư đáng lẽ phải cho vào một hộp ở hàng trên vào một hộp ở hàng dưới”.\n' +
      'Nhân viên: “Dựa vào những thông tin anh cung cấp, tôi sẽ tính ngay tất cả các trường hợp”.\n' +
      'Sau khi nhân viên chung cư tìm được tất cả các trường hợp để xác định đúng những hộp thư mà các bức thư thuộc về, xác suất để anh phân phát đúng ngay trong một lần bằng bao nhiêu?',
    diagramType: 'DE18_MAILBOX_P3_Q6',
    correctAnswer: '1/72',
    explanation:
      'Các hộp ở hàng trên là $\\{1; 2; 3; 4\\}$, các hộp ở hàng dưới là $\\{5; 6; 7; 8\\}$. Nhân viên đã bỏ $5$ bức thư vào các hộp $1, 2, 3, 4, 5$ (trong đó chỉ có hộp $5$ ở hàng dưới).\n' +
      '• Vì nhân viên bỏ nhầm vào $3$ hộp nên có đúng $2$ hộp trong $\\{1; 2; 3; 4; 5\\}$ đã nhận đúng thư.\n' +
      '• Vì có bức thư đáng lẽ cho vào hàng trên lại bị bỏ vào hàng dưới nên bức thư đang nằm ở hộp $5$ chắc chắn bị bỏ nhầm và thuộc về một hộp ở hàng trên $\\{1; 2; 3; 4\\}$.\n' +
      '• Do đó $2$ hộp nhận đúng thư đều nằm ở hàng trên: có $C_4^2 = 6$ cách chọn $2$ hộp đúng.\n' +
      '• Còn lại $2$ hộp bỏ nhầm ở hàng trên (gọi là $u, v$). Bức thư đang ở hộp $5$ phải thuộc về một trong hai hộp $u$ hoặc $v$: có $2$ cách chọn.\n' +
      '• Vì có đúng $2$ hộp trống trong $\\{6; 7; 8\\}$ đáng lẽ phải có thư nên hai bức thư đang ở $u$ và $v$ phải thuộc về $2$ hộp khác nhau trong $\\{6; 7; 8\\}$: có $A_3^2 = 6$ cách phân phối.\n' +
      'Tổng số trường hợp thỏa mãn tất cả thông tin của quản lý là $6 \\cdot 2 \\cdot 6 = 72$.\n' +
      'Vậy xác suất để nhân viên phân phát đúng ngay trong một lần là $\\dfrac{1}{72} \\approx 0,01$.',
  },
];
