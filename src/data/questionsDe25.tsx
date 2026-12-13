import { Question } from '../types';

export const QUESTIONS_DE25: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = \\dfrac{ax + b}{cx + d}$ có đồ thị là đường cong như hình vẽ bên.\nTọa độ tâm đối xứng của đồ thị hàm số đã cho là',
    diagramType: 'DE25_GRAPH_P1_Q1',
    options: [
      { key: 'A', text: '$\\left(0; \\dfrac{1}{2}\\right)$.' },
      { key: 'B', text: '$(1; 0)$.' },
      { key: 'C', text: '$\\left(\\dfrac{1}{2}; 1\\right)$.' },
      { key: 'D', text: '$\\left(1; \\dfrac{1}{2}\\right)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Đồ thị có đường tiệm cận đứng là $x = 1$ và đường tiệm cận ngang là $y = \\dfrac{1}{2}$.\n' +
      'Do đó tâm đối xứng của đồ thị là giao điểm hai đường tiệm cận $\\left(1; \\dfrac{1}{2}\\right)$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x) = \\dfrac{mx^2 + nx + p}{qx + r}$ có bảng biến thiên như hình vẽ bên dưới.\nGiá trị cực đại của hàm số đã cho bằng',
    diagramType: 'DE25_BBT_P1_Q2',
    options: [
      { key: 'A', text: '$3$.' },
      { key: 'B', text: '$-3$.' },
      { key: 'C', text: '$-5$.' },
      { key: 'D', text: '$1$.' },
    ],
    correctAnswer: 'C',
    explanation: 'Dựa vào bảng biến thiên, giá trị cực đại của hàm số đạt tại $x = -3$ và bằng $-5$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Khảo sát thời gian tự học trung bình vào buổi tối của học sinh lớp $12A$ thu được mẫu số liệu ghép nhóm sau:\nGiá trị đại diện của nhóm $[60; 90)$ là',
    diagramType: 'DE25_TABLE_P1_Q3',
    options: [
      { key: 'A', text: '$65$.' },
      { key: 'B', text: '$75$.' },
      { key: 'C', text: '$90$.' },
      { key: 'D', text: '$60$.' },
    ],
    correctAnswer: 'B',
    explanation: 'Giá trị đại diện của nhóm $[60; 90)$ là $x_3 = \\dfrac{60 + 90}{2} = 75$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = \\dfrac{ax + b}{cx + d}$ có đồ thị là đường cong như hình vẽ bên.\nTọa độ giao điểm của đồ thị hàm số với trục hoành là',
    diagramType: 'DE25_GRAPH_P1_Q4',
    options: [
      { key: 'A', text: '$(0; 2)$.' },
      { key: 'B', text: '$(0; 1)$.' },
      { key: 'C', text: '$(1; 0)$.' },
      { key: 'D', text: '$(2; 0)$.' },
    ],
    correctAnswer: 'D',
    explanation: 'Dựa vào hình vẽ, đồ thị hàm số cắt trục hoành $Ox$ tại điểm có tọa độ $(2; 0)$.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho đồ thị hàm số $y = \\dfrac{2x^2 + x - 5}{x + 3}$ có đường tiệm cận xiên là đường thẳng $\\Delta: y = ax + b$ với $a, b \\in \\mathbb{R}, a \\ne 0$. Giá trị của tổng $a + b$ bằng',
    options: [
      { key: 'A', text: '$-3$.' },
      { key: 'B', text: '$7$.' },
      { key: 'C', text: '$3$.' },
      { key: 'D', text: '$-5$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ta có $y = \\dfrac{2x^2 + x - 5}{x + 3} = 2x - 5 + \\dfrac{10}{x + 3}$.\n' +
      'Đường tiệm cận xiên là $\\Delta: y = 2x - 5$, suy ra $a = 2, b = -5 \\Rightarrow a + b = -3$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật và $SA \\perp (ABCD)$. Đường thẳng nào sau đây vuông góc với mặt phẳng $(SAD)$?',
    options: [
      { key: 'A', text: '$SC$.' },
      { key: 'B', text: '$SB$.' },
      { key: 'C', text: '$BC$.' },
      { key: 'D', text: '$CD$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Vì $SA \\perp (ABCD) \\Rightarrow SA \\perp CD$, lại có $CD \\perp AD$ (do $ABCD$ là hình chữ nhật) nên $CD \\perp (SAD)$.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$ (tham khảo hình vẽ dưới đây).\nKhẳng định nào dưới đây là đúng?',
    diagramType: 'DE25_BOX_P1_Q7',
    options: [
      { key: 'A', text: '$\\overrightarrow{AD} = \\overrightarrow{AB}$.' },
      { key: 'B', text: '$\\overrightarrow{AD} = \\overrightarrow{A\'C}$.' },
      { key: 'C', text: '$\\overrightarrow{AD} = \\overrightarrow{A\'B\'}$.' },
      { key: 'D', text: '$\\overrightarrow{AB} = \\overrightarrow{D\'C\'}$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Hai vectơ bằng nhau khi chúng cùng hướng và cùng độ dài. Trong hình hộp chữ nhật $ABCD.A\'B\'C\'D\'$, ta có $\\overrightarrow{AB} = \\overrightarrow{DC} = \\overrightarrow{D\'C\'}$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ tọa độ $Oxyz$, cho $\\vec{a}(1; 3; -1)$ và $\\vec{b}(2; 3; 6)$. Khi đó tọa độ của vectơ $\\vec{a} + 2\\vec{b}$ bằng:',
    options: [
      { key: 'A', text: '$(5; -9; -11)$.' },
      { key: 'B', text: '$(5; -9; 11)$.' },
      { key: 'C', text: '$(5; 9; 11)$.' },
      { key: 'D', text: '$(-5; 9; 11)$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ta có $2\\vec{b} = (4; 6; 12)$ nên $\\vec{a} + 2\\vec{b} = (1 + 4;\\, 3 + 6;\\, -1 + 12) = (5; 9; 11)$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x) = ax^3 + bx^2 + cx + d$ có đồ thị như hình vẽ dưới đây.\nHàm số $y = f(x)$ đồng biến trên khoảng nào dưới đây?',
    diagramType: 'DE25_GRAPH_P1_Q9',
    options: [
      { key: 'A', text: '$(0; 1)$.' },
      { key: 'B', text: '$(-\\infty; -1)$.' },
      { key: 'C', text: '$(-1; 1)$.' },
      { key: 'D', text: '$(2; +\\infty)$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Nhìn vào đồ thị, hàm số đồng biến trên khoảng $(0; 2)$. Vì $(0; 1) \\subset (0; 2)$ nên hàm số đồng biến trên $(0; 1)$.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ tọa độ $Oxyz$, cho điểm $M(-2; 5; 7)$. Tọa độ của vectơ $\\overrightarrow{MO}$ là',
    options: [
      { key: 'A', text: '$(-2; -5; 7)$.' },
      { key: 'B', text: '$(-2; 5; 7)$.' },
      { key: 'C', text: '$(2; -5; -7)$.' },
      { key: 'D', text: '$(2; 5; 7)$.' },
    ],
    correctAnswer: 'C',
    explanation: 'Ta có $\\overrightarrow{MO} = (0 - (-2);\\, 0 - 5;\\, 0 - 7) = (2; -5; -7)$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho $(a_n)$ là cấp số cộng có công sai khác không, và $a_2^2 + a_3^2 = a_4^2 + a_5^2$, khi đó tổng của $6$ số hạng đầu của $(a_n)$ là',
    options: [
      { key: 'A', text: '$-2$.' },
      { key: 'B', text: '$0$.' },
      { key: 'C', text: '$2$.' },
      { key: 'D', text: '$4$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gọi công sai của cấp số cộng là $d \\ne 0$. Từ $a_2^2 + a_3^2 = a_4^2 + a_5^2 \\Leftrightarrow (a_4^2 - a_2^2) + (a_5^2 - a_3^2) = 0 \\Leftrightarrow 2d(a_4 + a_2 + a_5 + a_3) = 0$.\n' +
      'Vì $d \\ne 0$ và $a_2 + a_5 = a_3 + a_4$ nên $2(a_3 + a_4) = 0 \\Rightarrow a_3 + a_4 = 0$.\n' +
      'Do đó $S_6 = \\dfrac{6(a_1 + a_6)}{2} = 3(a_3 + a_4) = 0$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Số nghiệm của hàm số $f(x) = \\dfrac{1}{2}\\ln\\dfrac{1 + x}{1 - x} - \\sin x$ là',
    options: [
      { key: 'A', text: '$1$.' },
      { key: 'B', text: '$0$.' },
      { key: 'C', text: '$3$.' },
      { key: 'D', text: '$2$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Tập xác định $D = (-1; 1)$. Ta có $f\'(x) = \\dfrac{1}{1 - x^2} - \\cos x$.\n' +
      'Với mọi $x \\in (-1; 1)$, ta có $0 < 1 - x^2 \\le 1 \\Rightarrow \\dfrac{1}{1 - x^2} \\ge 1 \\ge \\cos x$, suy ra $f\'(x) \\ge 0$ (dấu bằng chỉ xảy ra tại $x = 0$).\n' +
      'Do đó $f(x)$ đồng biến trên $(-1; 1)$, lại có $f(0) = 0$ nên $f(x) = 0$ có duy nhất $1$ nghiệm.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText: 'Hình vẽ là đồ thị của hàm số đạo hàm $y = f\'(x)$ của hàm số bậc năm $f(x)$.',
    diagramType: 'DE25_GRAPH_P2_Q1',
    statements: [
      {
        key: 'a',
        text: 'Với hai số thực tùy ý $x_1, x_2$ thỏa mãn $4 < x_1 < x_2 < 6$, ta có $f(x_1) < f(x_2)$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Hàm số $f(x)$ có cực trị tại ba điểm phân biệt.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Khi $f(0) = 0$, với số thực dương $a$, nếu đồ thị của hàm số $y = f(x)$ và đường thẳng $y = a$ cắt nhau tại hai điểm phân biệt thì giá trị cực đại của hàm số $f(x)$ bằng $a$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Phương trình $f\'(x) = 0$ có ba nghiệm thực phân biệt.',
        correct: true,
      },
    ],
    explanation:
      '• a) Đúng: Trên khoảng $(4; 6)$ có $f\'(x) > 0$ nên $f(x)$ đồng biến trên $(4; 6)$, suy ra $f(x_1) < f(x_2)$.\n' +
      '• b) Sai: Phương trình $f\'(x) = 0$ có ba nghiệm $\\alpha < 0 < 4 < \\beta$, nhưng tại $x = 4$ đồ thị $f\'(x)$ tiếp xúc với $Ox$ nên $f\'(x)$ không đổi dấu. Vậy $f(x)$ chỉ có $2$ điểm cực trị tại $x = \\alpha$ và $x = \\beta$.\n' +
      '• c) Đúng: Hàm số nghịch biến trên $(-\\infty; \\alpha)$ và $(\\beta; +\\infty)$, đồng biến trên $(\\alpha; \\beta)$. Khi $f(0) = 0$, ta có $f(\\alpha) < 0 < f(\\beta)$. Đường thẳng $y = a > 0$ cắt đồ thị tại đúng $2$ điểm phân biệt khi và chỉ khi nó đi qua điểm cực đại, tức $a = f(\\beta)$.\n' +
      '• d) Đúng: Đồ thị $y = f\'(x)$ có đúng $3$ điểm chung với trục hoành tại $x = \\alpha, x = 4, x = \\beta$.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong không gian với hệ trục tọa độ $Oxyz$, cho khối chóp $S.ABCD$ có đáy $ABCD$ là hình vuông với $A(-3; -3; 0)$, $B(3; -3; 0)$, $C(3; 3; 0)$, $D(-3; 3; 0)$ và $S(0; 0; 4)$. Gọi $O(0; 0; 0)$ là tâm của hình vuông $ABCD$; $M, N$ lần lượt là trung điểm của $BC$ và $AD$. Điểm $P$ nằm trên đoạn $OS$ và cách đều mặt đáy với bốn mặt bên của khối chóp.',
    diagramType: 'DE25_PYRAMID_P2_Q2',
    statements: [
      {
        key: 'a',
        text: 'Diện tích toàn phần của khối chóp $S.ABCD$ bằng $96$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Ta có $OP = \\dfrac{8}{5}$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Các điểm $M, N$ có tọa độ lần lượt là $M(3; 0; 0)$, $N(-3; 0; 0)$, và $OM = ON = 3$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Khi tam giác $ORS$ quay quanh cạnh $OS$, với $R$ di động trên nửa đường tròn tâm $O$, bán kính $3$ trong mặt phẳng đáy, khối tạo thành có thể tích bằng $12\\pi$.',
        correct: false,
      },
    ],
    explanation:
      '• a) Đúng: Cạnh đáy $AB = 6 \\Rightarrow S_{\\text{đáy}} = 36$. Trung đoạn $SM = \\sqrt{3^2 + 4^2} = 5 \\Rightarrow S_{\\text{xq}} = 4 \\cdot \\dfrac{1}{2} \\cdot 6 \\cdot 5 = 60$. Vậy $S_{\\text{tp}} = 36 + 60 = 96$.\n' +
      '• b) Sai: Đặt $OP = p$. Khoảng cách từ $P$ đến $(SBC)$ là $d = d(P, SM) = \\dfrac{SP \\cdot OM}{SM} = \\dfrac{3(4 - p)}{5}$. Cho $d = p \\Rightarrow 5p = 12 - 3p \\Rightarrow p = \\dfrac{3}{2} \\ne \\dfrac{8}{5}$.\n' +
      '• c) Đúng: $M(3; 0; 0), N(-3; 0; 0)$ và $OM = ON = 3$.\n' +
      '• d) Sai: Vì $R$ chỉ chạy trên nửa đường tròn tâm $O$ bán kính $3$ nên tam giác $ORS$ quét ra một nửa khối nón có bán kính $3$ và chiều cao $4$, thể tích là $V = \\dfrac{1}{2} \\cdot \\dfrac{1}{3}\\pi \\cdot 3^2 \\cdot 4 = 6\\pi \\ne 12\\pi$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Kết quả khảo sát năng suất lúa của một số thửa ruộng được cho mẫu số liệu như sau:',
    diagramType: 'DE25_TABLE_P2_Q3',
    statements: [
      {
        key: 'a',
        text: 'Khoảng biến thiên của mẫu số liệu là $1,3$ (tấn/ha).',
        correct: false,
      },
      {
        key: 'b',
        text: 'Phương sai của mẫu số liệu ghép nhóm trên là $0,086656$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên là $0,4675$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Chọn ngẫu nhiên, đồng thời $3$ thửa ruộng từ $25$ thửa ruộng được khảo sát. Xác suất để chọn được $3$ thửa ruộng thuộc $3$ nhóm khác nhau sao cho giá trị đại diện của nhóm có năng suất lớn nhất và nhóm có năng suất nhỏ nhất trong $3$ nhóm đó chênh lệch nhau đúng $0,4$ tấn/ha là $\\dfrac{392}{2300}$.',
        correct: true,
      },
    ],
    explanation:
      'Cỡ mẫu $n = 3 + 4 + 6 + 5 + 5 + 2 = 25$.\n' +
      '• a) Sai: Khoảng biến thiên là $R = 6,7 - 5,5 = 1,2$ (tấn/ha).\n' +
      '• b) Đúng: Giá trị trung bình $\\bar{x} = 6,088$; phương sai $s^2 = \\dfrac{1}{25}(3 \\cdot 5,6^2 + 4 \\cdot 5,8^2 + 6 \\cdot 6^2 + 5 \\cdot 6,2^2 + 5 \\cdot 6,4^2 + 2 \\cdot 6,6^2) - 6,088^2 = 0,086656$.\n' +
      '• c) Đúng: $Q_1 = 5,7 + \\dfrac{6,25 - 3}{4} \\cdot 0,2 = 5,8625$; $Q_3 = 6,3 + \\dfrac{18,75 - 18}{5} \\cdot 0,2 = 6,33 \\Rightarrow \\Delta_Q = Q_3 - Q_1 = 0,4675$.\n' +
      '• d) Đúng: Để hiệu giá trị đại diện lớn nhất và nhỏ nhất bằng $0,4$ thì $3$ nhóm phải liên tiếp nhau: $n(A) = 3 \\cdot 4 \\cdot 6 + 4 \\cdot 6 \\cdot 5 + 6 \\cdot 5 \\cdot 5 + 5 \\cdot 5 \\cdot 2 = 72 + 120 + 150 + 50 = 392$. Không gian mẫu $C_{25}^3 = 2300$, nên $P(A) = \\dfrac{392}{2300}$.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong một khu dân cư có một bãi cỏ hình quạt như hình vẽ. Bán kính của hình quạt là $OA = 60\\text{ m}$, $\\angle AOB = \\dfrac{2\\pi}{3}$. Người thứ nhất xuất phát từ tâm $O$, đi dọc theo $OA$ về phía $A$ với vận tốc $1\\text{ m/s}$; đồng thời người thứ hai xuất phát từ $A$, chạy dọc theo cung $\\overset{\\frown}{AB}$ về phía $B$ với vận tốc $\\dfrac{2\\pi}{3}\\text{ m/s}$. Sau $t$ giây ($0 \\le t \\le 60$), vị trí của hai người lần lượt là $M$ và $N$. Gọi độ dài $MN$ là $f(t)$ mét.',
    diagramType: 'DE25_SECTOR_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Khi $t = 30$, $MN \\perp OA$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Hàm số $y = f(t)$ đồng biến trên khoảng $(30; 45)$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Phương trình $f(t) = 60$ có đúng một nghiệm trên khoảng $(45; 60)$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Nếu hàm số $f(t)$ đạt giá trị nhỏ nhất tại $t = t_0$ thì $t_0 \\in (0; 30)$.',
        correct: true,
      },
    ],
    explanation:
      'Ta có $OM = t$, $ON = 60$, $\\angle MON = \\dfrac{\\frac{2\\pi}{3}t}{60} = \\dfrac{\\pi t}{90}$.\n' +
      'Theo định lý cosin: $f(t) = \\sqrt{g(t)}$ với $g(t) = t^2 + 3600 - 120t\\cos\\dfrac{\\pi t}{90}$.\n' +
      '• a) Đúng: Khi $t = 30$, $OM = 30, ON = 60, \\angle MON = \\dfrac{\\pi}{3} \\Rightarrow MN = 30\\sqrt{3}$, thỏa $MN^2 + OM^2 = ON^2$ nên $MN \\perp OA$.\n' +
      '• b) Đúng: $g\'(t) = 2t - 120\\cos\\dfrac{\\pi t}{90} + \\dfrac{4\\pi t}{3}\\sin\\dfrac{\\pi t}{90}$. Trên $(30; 45)$ có $2t > 60$, $120\\cos\\dfrac{\\pi t}{90} < 60$ và $\\sin\\dfrac{\\pi t}{90} > 0 \\Rightarrow g\'(t) > 0$, nên $f(t)$ đồng biến.\n' +
      '• c) Sai: $f(t) = 60 \\Leftrightarrow t = 120\\cos\\dfrac{\\pi t}{90}$. Trên $(45; 60)$ thì $t > 45 > 0$ còn $\\cos\\dfrac{\\pi t}{90} < 0$, nên phương trình vô nghiệm.\n' +
      '• d) Đúng: Ta có $g\'\'(t) > 0$ trên $[0; 60]$ nên $g\'(t)$ đồng biến trên $[0; 60]$. Vì $g\'(0) = -120 < 0$ và $g\'(30) = 20\\sqrt{3}\\pi > 0$ nên $g\'(t) = 0$ có nghiệm duy nhất $t_0 \\in (0; 30)$, là điểm cực tiểu duy nhất của $f(t)$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Hình vẽ đây là một hình vuông lớn được ghép bởi bốn tam giác vuông bằng nhau và một hình vuông nhỏ ở chính giữa, góc nhỏ nhất trong tam giác vuông là $\\alpha$ ($0^\\circ < \\alpha < 45^\\circ$), và tỉ số diện tích giữa hình vuông nhỏ và hình vuông lớn là $1 : 4$, khi đó $\\tan\\alpha$ bằng bao nhiêu?',
    diagramType: 'DE25_SQUARE_P3_Q1',
    correctAnswer: '(4-√7)/3',
    explanation:
      'Gọi cạnh hình vuông lớn là $a > 0$, cạnh hình vuông nhỏ là $a(\\cos\\alpha - \\sin\\alpha)$.\n' +
      'Theo giả thiết: $(\\cos\\alpha - \\sin\\alpha)^2 = \\dfrac{1}{4} \\Leftrightarrow 1 - 2\\sin\\alpha\\cos\\alpha = \\dfrac{1}{4} \\Leftrightarrow \\sin\\alpha\\cos\\alpha = \\dfrac{3}{8}$.\n' +
      'Chia cho $\\sin^2\\alpha + \\cos^2\\alpha = 1$: $\\dfrac{\\tan\\alpha}{\\tan^2\\alpha + 1} = \\dfrac{3}{8} \\Leftrightarrow 3\\tan^2\\alpha - 8\\tan\\alpha + 3 = 0$.\n' +
      'Vì $0^\\circ < \\alpha < 45^\\circ$ nên $0 < \\tan\\alpha < 1$, do đó $\\tan\\alpha = \\dfrac{4 - \\sqrt{7}}{3} \\approx 0,45$.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Để đo chiều cao của một tòa tháp nọ, trên mặt đất nằm ngang bên cạnh tòa tháp tại ba điểm thẳng hàng $A, B, C$ đo được góc nâng đến đỉnh $P$ của tháp lần lượt là $30^\\circ, 60^\\circ, 45^\\circ$, và $AB = BC = 50$ mét, khi đó chiều cao của tòa tháp $OP$ bằng bao nhiêu mét?',
    diagramType: 'DE25_TOWER_P3_Q2',
    correctAnswer: '10√15',
    explanation:
      'Đặt $OP = h > 0$. Ta có $OA = \\dfrac{h}{\\tan 30^\\circ} = \\sqrt{3}h$, $OB = \\dfrac{h}{\\tan 60^\\circ} = \\dfrac{\\sqrt{3}}{3}h$, $OC = \\dfrac{h}{\\tan 45^\\circ} = h$.\n' +
      'Vì $B$ là trung điểm của $AC$ ($AB = BC = 50\\text{ m}$), áp dụng công thức đường trung tuyến trong $\\triangle OAC$:\n' +
      '$2OB^2 + \\dfrac{AC^2}{2} = OA^2 + OC^2 \\Leftrightarrow \\dfrac{2}{3}h^2 + 5000 = 3h^2 + h^2 \\Leftrightarrow \\dfrac{10}{3}h^2 = 5000 \\Leftrightarrow h^2 = 1500 \\Leftrightarrow h = 10\\sqrt{15}\\text{ (m)}$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Một chiếc thuyền đang chạy trên hồ theo hướng từ nam lên bắc với vận tốc $10\\text{ m/s}$. Trên một cây cầu cao $20\\text{ m}$ so với mặt nước, một ô tô đang chạy từ tây sang đông với vận tốc $20\\text{ m/s}$. Ở thời điểm đang xét, thuyền cách điểm $P$ về phía nam $40\\text{ m}$, còn ô tô cách điểm $Q$ về phía tây $30\\text{ m}$, trong đó $PQ$ vuông góc với mặt nước và $PQ = 20\\text{ m}$.\nBỏ qua kích thước của thuyền và ô tô. Biết phương chuyển động của thuyền và ô tô vuông góc nhau như hình vẽ. Tính khoảng cách nhỏ nhất giữa thuyền và ô tô (đơn vị: mét).',
    diagramType: 'DE25_BOAT_CAR_P3_Q3',
    correctAnswer: '30',
    explanation:
      'Chọn hệ trục tọa độ $Oxyz$ với $O \\equiv P$, trục $Ox$ theo hướng từ bắc xuống nam, trục $Oy$ theo hướng từ tây sang đông, trục $Oz$ thẳng đứng hướng lên trên.\n' +
      'Sau $t$ giây, vị trí của thuyền là $A_t(40 - 10t; 0; 0)$ và vị trí của ô tô là $B_t(0; -30 + 20t; 20)$.\n' +
      'Ta có $A_tB_t^2 = (40 - 10t)^2 + (-30 + 20t)^2 + 20^2 = 100(5t^2 - 20t + 29) = 100[5(t - 2)^2 + 9] \\ge 900$.\n' +
      'Dấu bằng xảy ra khi $t = 2$. Vậy khoảng cách nhỏ nhất giữa thuyền và ô tô là $\\sqrt{900} = 30\\text{ m}$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Có $6$ chiếc bánh đôi một khác nhau và $6$ chai nước uống giống nhau.\nChia số bánh và nước uống vào $3$ chiếc đĩa giống nhau sao cho mỗi đĩa có ít nhất một chiếc bánh và ít nhất một chai nước uống. Hỏi có bao nhiêu cách chia?',
    correctAnswer: '900',
    explanation:
      'Bước 1: Chia $6$ chiếc bánh đôi một khác nhau vào $3$ đĩa giống nhau, mỗi đĩa ít nhất $1$ bánh. Các phân hoạch là $(4,1,1)$, $(3,2,1)$, $(2,2,2)$:\n' +
      '• $(4,1,1)$: $\\dfrac{C_6^4 C_2^1 C_1^1}{2!} = 15$ cách.\n' +
      '• $(3,2,1)$: $C_6^3 C_3^2 C_1^1 = 60$ cách.\n' +
      '• $(2,2,2)$: $\\dfrac{C_6^2 C_4^2 C_2^2}{3!} = 15$ cách.\n' +
      'Tổng cộng có $15 + 60 + 15 = 90$ cách chia bánh.\n' +
      'Bước 2: Sau khi chia bánh, $3$ đĩa trở nên phân biệt. Chia $6$ chai nước giống nhau vào $3$ đĩa phân biệt sao cho mỗi đĩa có ít nhất $1$ chai ($x + y + z = 6; x, y, z \\ge 1$) có $C_{6-1}^{3-1} = C_5^2 = 10$ cách.\n' +
      'Vậy tổng số cách chia là $90 \\cdot 10 = 900$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho một khung trang trí có dạng đa giác đều $12$ cạnh $A_1A_2\\dots A_{12}$ cố định. Bạn Dũng có $12$ bóng đèn gồm $4$ bóng màu đỏ và $8$ bóng màu xanh, các bóng đèn có công suất đôi một khác nhau. Dũng lắp ngẫu nhiên mỗi bóng đèn vào một đỉnh của đa giác.\nGọi $P$ là xác suất để cách sắp xếp thỏa mãn đồng thời ba điều kiện:\n1. Mỗi hình vuông có $4$ đỉnh là các đỉnh của đa giác đều có ít nhất một bóng đèn màu đỏ.\n2. Mỗi tam giác đều có $3$ đỉnh là các đỉnh của đa giác đều có ít nhất một bóng đèn màu đỏ.\n3. Không có hai bóng đèn màu đỏ nào nằm tại hai đỉnh đối diện nhau qua tâm của đa giác.\nTính giá trị của $1650P$.',
    diagramType: 'DE25_POLYGON_P3_Q5',
    correctAnswer: '80',
    explanation:
      'Xếp $12$ đỉnh vào bảng $3 \\times 4$ với $3$ hàng là $3$ hình vuông ($S_1, S_2, S_3$) và $4$ cột là $4$ tam giác đều ($T_1, T_2, T_3, T_4$):\n' +
      'Hàng 1: $(A_1, A_{10}, A_7, A_4)$; Hàng 2: $(A_5, A_2, A_{11}, A_8)$; Hàng 3: $(A_9, A_6, A_3, A_{12})$.\n' +
      'Để mỗi hàng và mỗi cột đều có ít nhất $1$ bóng đỏ trong khi chỉ có $4$ bóng đỏ thì mỗi cột có đúng $1$ bóng đỏ và số bóng đỏ ở $3$ hàng là hoán vị của $(2, 1, 1)$.\n' +
      '• Chọn hàng có $2$ bóng đỏ: $3$ cách.\n' +
      '• Chọn $2$ cột cho hàng đó sao cho không đối diện qua tâm (loại cặp cột $(1;3)$ và $(2;4)$): $C_4^2 - 2 = 4$ cách.\n' +
      '• Xếp $2$ bóng đỏ còn lại vào $2$ hàng và $2$ cột còn lại: $2! = 2$ cách.\n' +
      'Tổng số cách chọn vị trí cho $4$ bóng đỏ là $3 \\cdot 4 \\cdot 2 = 24$ cách.\n' +
      'Suy ra $P = \\dfrac{24 \\cdot 4! \\cdot 8!}{12!} = \\dfrac{24}{C_{12}^4} = \\dfrac{24}{495} = \\dfrac{8}{165}$. Do đó $1650P = 80$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho hàm số $f(x) = x^3 + ax$ có hai điểm cực trị $x_1, x_2$ ($x_1 < x_2$). Kí hiệu $A(x_1; f(x_1))$, $B(x_2; f(x_2))$. Biết trên đồ thị hàm số $g(x) = e^{-ax}$ tồn tại điểm $P$ sao cho tam giác $PAB$ cân tại $P$. Tìm tập giá trị của $a$.',
    diagramType: 'DE25_CURVES_P3_Q6',
    correctAnswer: '[-√(6e)/(2e); 0)',
    explanation:
      'Hàm số có $2$ điểm cực trị khi $f\'(x) = 3x^2 + a = 0$ có $2$ nghiệm phân biệt $\\Leftrightarrow a < 0$.\n' +
      'Khi đó $A\\left(-\\sqrt{-\\dfrac{a}{3}}; -\\dfrac{2a}{3}\\sqrt{-\\dfrac{a}{3}}\\right)$ và $B\\left(\\sqrt{-\\dfrac{a}{3}}; \\dfrac{2a}{3}\\sqrt{-\\dfrac{a}{3}}\\right)$ đối xứng nhau qua $O$.\n' +
      'Với $P(x; e^{-ax}) \\in (g)$, điều kiện $PA = PB$ rút gọn thành $x + \\dfrac{2a}{3}e^{-ax} = 0$.\n' +
      'Xét $h(x) = x + \\dfrac{2a}{3}e^{-ax}$ có $h\'(x) = 1 - \\dfrac{2a^2}{3}e^{-ax} = 0 \\Leftrightarrow x_0 = -\\dfrac{1}{a}\\ln\\dfrac{3}{2a^2}$.\n' +
      'Vì $a < 0$, $h(x)$ đạt giá trị lớn nhất tại $x_0$ và $\\lim_{x \\to \\pm\\infty} h(x) = -\\infty$, nên $h(x) = 0$ có nghiệm khi và chỉ khi $h(x_0) = \\dfrac{1}{a}\\left(1 - \\ln\\dfrac{3}{2a^2}\\right) \\ge 0 \\Leftrightarrow \\ln\\dfrac{3}{2a^2} \\ge 1 \\Leftrightarrow a^2 \\le \\dfrac{3}{2e}$.\n' +
      'Kết hợp $a < 0$, ta được $a \\in \\left[-\\dfrac{\\sqrt{6e}}{2e}; 0\\right)$.',
  },
];
