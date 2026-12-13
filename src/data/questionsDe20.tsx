import { Question } from '../types';

export const QUESTIONS_DE20: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = \\dfrac{2x - 2}{x + 2}$ có tập xác định là $D$. Hàm số đã cho có đạo hàm trên $D$ là',
    options: [
      { key: 'A', text: "$y' = -\\dfrac{2}{(x + 2)^2}$." },
      { key: 'B', text: "$y' = \\dfrac{6}{(x + 2)^2}$." },
      { key: 'C', text: "$y' = \\dfrac{2}{(x + 2)^2}$." },
      { key: 'D', text: "$y' = -\\dfrac{6}{(x + 2)^2}$." },
    ],
    correctAnswer: 'B',
    explanation:
      'Với $y = \\dfrac{ax + b}{cx + d}$ ta có $y\' = \\dfrac{ad - bc}{(cx + d)^2}$.\n' +
      'Áp dụng cho $y = \\dfrac{2x - 2}{x + 2}$: $y\' = \\dfrac{2\\cdot 2 - (-2)\\cdot 1}{(x + 2)^2} = \\dfrac{6}{(x + 2)^2}$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho khối lăng trụ có thể tích $V = 32$, đáy là hình vuông cạnh bằng $4$. Chiều cao $h$ của khối lăng trụ đã cho bằng',
    options: [
      { key: 'A', text: '$h = 4$.' },
      { key: 'B', text: '$h = 8$.' },
      { key: 'C', text: '$h = 16$.' },
      { key: 'D', text: '$h = 2$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Diện tích đáy là $S = 4^2 = 16$.\n' +
      'Thể tích khối lăng trụ $V = S \\cdot h \\Rightarrow h = \\dfrac{V}{S} = \\dfrac{32}{16} = 2$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ có đồ thị như hình vẽ\nĐồ thị hàm số đã cho có đường tiệm cận ngang là',
    diagramType: 'DE20_GRAPH_P1_Q3',
    options: [
      { key: 'A', text: '$x = 1$.' },
      { key: 'B', text: '$y = 2$.' },
      { key: 'C', text: '$y = 1$.' },
      { key: 'D', text: '$y = 3$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Quan sát đồ thị hàm số, khi $x \\to \\pm\\infty$ thì $y \\to 2$ (đường nét đứt nằm ngang cắt trục $Oy$ tại tung độ $2$).\n' +
      'Vậy đường tiệm cận ngang của đồ thị hàm số là $y = 2$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      "Cho hình lập phương $ABCD.A'B'C'D'$ có độ dài cạnh bằng $1$. Độ dài của véc tơ $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$ bằng",
    options: [
      { key: 'A', text: '$\\sqrt{2}$.' },
      { key: 'B', text: '$3$.' },
      { key: 'C', text: '$\\sqrt{3}$.' },
      { key: 'D', text: '$2\\sqrt{3}$.' },
    ],
    correctAnswer: 'C',
    explanation:
      "Theo quy tắc hình hộp ta có $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$.\n" +
      "Vì $ABCD.A'B'C'D'$ là hình lập phương cạnh $1$ nên đường chéo $AC' = \\sqrt{1^2 + 1^2 + 1^2} = \\sqrt{3}$.\n" +
      "Suy ra $|\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}| = AC' = \\sqrt{3}$.",
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ tọa độ $Oxyz$, cho vectơ $\\vec{u} = (3; -1; 2)$ và điểm $A(0; -1; 1)$. Tọa độ điểm $B$ thỏa mãn $\\overrightarrow{AB} = \\vec{u}$ là',
    options: [
      { key: 'A', text: '$(6; -1; 3)$.' },
      { key: 'B', text: '$(-3; 2; -3)$.' },
      { key: 'C', text: '$(-3; 0; -1)$.' },
      { key: 'D', text: '$(3; -2; 3)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Ta có $\\overrightarrow{AB} = \\vec{u} \\Leftrightarrow \\begin{cases} x_B - 0 = 3 \\\\ y_B - (-1) = -1 \\\\ z_B - 1 = 2 \\end{cases} \\Leftrightarrow \\begin{cases} x_B = 3 \\\\ y_B = -2 \\\\ z_B = 3 \\end{cases}$.\n' +
      'Vậy tọa độ điểm $B(3; -2; 3)$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ tọa độ $Oxyz$, cho điểm $M$ thỏa mãn $\\overrightarrow{OM} = -2\\vec{i} + \\vec{j} + 3\\vec{k}$. Tọa độ điểm $M$ là',
    options: [
      { key: 'A', text: '$(2; -1; -3)$.' },
      { key: 'B', text: '$(2; 1; 3)$.' },
      { key: 'C', text: '$(-2; 1; 3)$.' },
      { key: 'D', text: '$(-2; -1; 3)$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Từ $\\overrightarrow{OM} = -2\\vec{i} + 1\\vec{j} + 3\\vec{k}$ suy ra tọa độ điểm $M(-2; 1; 3)$.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Kết quả đo chiều cao của $45$ học sinh lớp $12A$ được thống kê như sau?\nKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng',
    diagramType: 'DE20_TABLE_P1_Q7',
    options: [
      { key: 'A', text: '$25$.' },
      { key: 'B', text: '$20$.' },
      { key: 'C', text: '$35$.' },
      { key: 'D', text: '$30$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Nhóm đầu tiên là $[155; 160)$ (đầu mút trái $155$) và nhóm cuối cùng là $[175; 180)$ (đầu mút phải $180$), cả hai nhóm đều có tần số dương.\n' +
      'Khoảng biến thiên của mẫu số liệu ghép nhóm là $R = 180 - 155 = 25$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ có đồ thị như hình vẽ\nĐiểm cực đại của hàm số đã cho',
    diagramType: 'DE20_GRAPH_P1_Q8',
    options: [
      { key: 'A', text: '$x = 1$.' },
      { key: 'B', text: '$x = 2$.' },
      { key: 'C', text: '$x = 0$.' },
      { key: 'D', text: '$x = -2$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Quan sát đồ thị hàm số, đỉnh cực đại nằm tại điểm $(0; 2)$.\n' +
      'Do đó điểm cực đại của hàm số đã cho là $x = 0$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Nghiệm của phương trình $\\log_3(4x - 7) = 2$ là',
    options: [
      { key: 'A', text: '$x = \\dfrac{13}{4}$.' },
      { key: 'B', text: '$x = \\dfrac{9}{4}$.' },
      { key: 'C', text: '$x = 3$.' },
      { key: 'D', text: '$x = 4$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Điều kiện: $4x - 7 > 0 \\Leftrightarrow x > \\dfrac{7}{4}$.\n' +
      'Ta có $\\log_3(4x - 7) = 2 \\Leftrightarrow 4x - 7 = 3^2 = 9 \\Leftrightarrow 4x = 16 \\Leftrightarrow x = 4$ (thỏa mãn).',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho tập hợp $A = \\{-1; 0; 1\\}$, $B = \\{(x_1; x_2; x_3; x_4; x_5) \\mid x_i \\in A, i = 1, 2, 3, 4, 5\\}$.\n' +
      'Số phần tử của tập hợp $B$ thỏa mãn $1 \\le |x_1| + |x_2| + |x_3| + |x_4| + |x_5| \\le 3$ là',
    options: [
      { key: 'A', text: '$60$.' },
      { key: 'B', text: '$100$.' },
      { key: 'C', text: '$120$.' },
      { key: 'D', text: '$130$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Vì $x_i \\in \\{-1; 0; 1\\}$ nên $|x_i| \\in \\{0; 1\\}$. Đặt $k = |x_1| + |x_2| + |x_3| + |x_4| + |x_5|$ là số thành phần khác $0$ trong bộ $5$ số.\n' +
      'Với mỗi giá trị $k \\in \\{1; 2; 3\\}$, có $C_5^k$ cách chọn vị trí cho $k$ số khác $0$, và mỗi vị trí đó có $2$ cách chọn giá trị ($1$ hoặc $-1$), các vị trí còn lại bằng $0$.\n' +
      'Tổng số phần tử thỏa mãn là: $C_5^1 \\cdot 2^1 + C_5^2 \\cdot 2^2 + C_5^3 \\cdot 2^3 = 10 + 40 + 80 = 130$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong các hàm số cho dưới đây, hàm số nào đồng biến $(-\\infty; +\\infty)$?',
    options: [
      { key: 'A', text: '$y = -x^3 + 3x + 1$.' },
      { key: 'B', text: '$y = 2x^3 + x - 5$.' },
      { key: 'C', text: '$y = \\sqrt{x}$.' },
      { key: 'D', text: '$y = \\dfrac{2x - 1}{x + 1}$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Xét hàm số $y = 2x^3 + x - 5$ xác định trên $\\mathbb{R}$.\n' +
      'Ta có $y\' = 6x^2 + 1 > 0$ với mọi $x \\in \\mathbb{R}$.\n' +
      'Do đó hàm số $y = 2x^3 + x - 5$ đồng biến trên $(-\\infty; +\\infty)$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Giá trị lớn nhất của hàm số $y = 2\\cos x + 3\\sqrt{1 - \\cos 2x}$ là',
    options: [
      { key: 'A', text: '$\\sqrt{22}$.' },
      { key: 'B', text: '$5$.' },
      { key: 'C', text: '$4$.' },
      { key: 'D', text: '$\\sqrt{13}$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ta có $1 - \\cos 2x = 2\\sin^2 x \\Rightarrow \\sqrt{1 - \\cos 2x} = \\sqrt{2}|\\sin x|$.\n' +
      'Suy ra $y = 2\\cos x + 3\\sqrt{2}|\\sin x|$.\n' +
      'Theo bất đẳng thức Bunhiacopxki: $y \\le \\sqrt{2^2 + (3\\sqrt{2})^2} \\cdot \\sqrt{\\cos^2 x + \\sin^2 x} = \\sqrt{4 + 18} = \\sqrt{22}$.\n' +
      'Dấu bằng xảy ra khi $\\cos x = \\dfrac{2}{\\sqrt{22}}$ và $|\\sin x| = \\dfrac{3\\sqrt{2}}{\\sqrt{22}}$. Vậy $\\max y = \\sqrt{22}$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Cho hàm số $f(x) = \\dfrac{x - 2}{x - 1}$ có đồ thị là đường cong $(C)$.',
    diagramType: 'DE20_GRAPH_P2_Q1',
    statements: [
      {
        key: 'a',
        text: 'Hàm số đồng biến trên khoảng $(-\\infty; +\\infty)$.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Đồ thị $(C)$ như hình vẽ dưới đây.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Đồ thị $(C)$ có đường tiệm cận ngang $y = 1$ và đường tiệm cận đứng $x = 1$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Gọi $M, m$ lần lượt là giá trị lớn nhất, giá trị nhỏ nhất của hàm số $y = |f(x)|$ trên đoạn $\\left[\\dfrac{3}{2}; 3\\right]$. Khi đó: $2M + 2026m = 2027$.',
        correct: false,
      },
    ],
    explanation:
      'Tập xác định $D = \\mathbb{R} \\setminus \\{1\\}$. Đạo hàm $f\'(x) = \\dfrac{1}{(x - 1)^2} > 0, \\forall x \\ne 1$.\n' +
      'a) Sai: Hàm số không xác định tại $x = 1$ nên chỉ đồng biến trên từng khoảng $(-\\infty; 1)$ và $(1; +\\infty)$, không đồng biến trên $(-\\infty; +\\infty)$.\n' +
      'b) Đúng: Đồ thị $(C)$ có tiệm cận đứng $x = 1$, tiệm cận ngang $y = 1$, cắt trục tung tại $(0; 2)$ và cắt trục hoành tại $(2; 0)$, hoàn toàn khớp với hình vẽ.\n' +
      'c) Đúng: $\\lim_{x \\to \\pm\\infty} f(x) = 1$ (TCN $y = 1$) và $\\lim_{x \\to 1^\\pm} f(x) = \\mp\\infty$ (TCĐ $x = 1$).\n' +
      'd) Sai: Trên $\\left[\\dfrac{3}{2}; 3\\right]$, $f(x)$ đồng biến từ $f\\left(\\dfrac{3}{2}\\right) = -1$ qua $f(2) = 0$ đến $f(3) = \\dfrac{1}{2}$. Do đó trên $\\left[\\dfrac{3}{2}; 3\\right]$, $M = \\max |f(x)| = 1$ và $m = \\min |f(x)| = 0$. Suy ra $2M + 2026m = 2 \\cdot 1 + 0 = 2 \\ne 2027$.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Cho hàm số $f(x)$ xác định trên tập số thực và hàm bậc ba $g(x) = x^3 + ax^2 + bx + c$ đồng biến trên $\\mathbb{R}$, thỏa mãn điều kiện $2f(x) = g(x) - g(-x)$ với mọi số thực $x$. (Biết $a, b, c$ là các hằng số.)',
    statements: [
      {
        key: 'a',
        text: '$a^2 \\le 3b$.',
        correct: true,
      },
      {
        key: 'b',
        text: "Phương trình $f'(x) = 0$ có hai nghiệm thực phân biệt.",
        correct: false,
      },
      {
        key: 'c',
        text: "Nếu phương trình $f'(x) = 0$ có nghiệm thực thì $g'(1) = 1$.",
        correct: false,
      },
      {
        key: 'd',
        text: "Nếu phương trình $f'(x) = 0$ có nghiệm thực thì $g'(x) = f'(x)$ với mọi $x \\in \\mathbb{R}$.",
        correct: true,
      },
    ],
    explanation:
      'Ta có $g\'(x) = 3x^2 + 2ax + b$.\n' +
      'a) Đúng: Vì $g(x)$ đồng biến trên $\\mathbb{R}$ nên $g\'(x) \\ge 0, \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta\' = a^2 - 3b \\le 0 \\Leftrightarrow a^2 \\le 3b$.\n' +
      'b) Sai: Ta có $2f(x) = (x^3 + ax^2 + bx + c) - (-x^3 + ax^2 - bx + c) = 2x^3 + 2bx \\Rightarrow f(x) = x^3 + bx \\Rightarrow f\'(x) = 3x^2 + b$. Do $3b \\ge a^2 \\ge 0 \\Rightarrow b \\ge 0$, nên $3x^2 + b = 0$ chỉ có tối đa $1$ nghiệm (khi $b = 0$) hoặc vô nghiệm (khi $b > 0$), không thể có $2$ nghiệm phân biệt.\n' +
      'c) Sai: Nếu $f\'(x) = 3x^2 + b = 0$ có nghiệm thực thì (kết hợp $b \\ge 0$) bắt buộc $b = 0$. Khi đó $a^2 \\le 3b = 0 \\Rightarrow a = 0$. Suy ra $g\'(x) = 3x^2 \\Rightarrow g\'(1) = 3 \\ne 1$.\n' +
      'd) Đúng: Khi $f\'(x) = 0$ có nghiệm thực thì $a = b = 0$, do đó $g\'(x) = 3x^2 = f\'(x)$ với mọi $x \\in \\mathbb{R}$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Cho hình chóp tứ giác đều $S.ABCD$, $O$ là tâm của đáy $ABCD$, được gắn vào hệ trục toạ độ $Oxyz$ như hình vẽ.\n' +
      'Biết cạnh $SA = AB = 3\\sqrt{2}$ và điểm $G$ là trọng tâm tam giác $SAB$. Khi đó:',
    diagramType: 'DE20_PYRAMID_P2_Q3',
    statements: [
      {
        key: 'a',
        text: 'Độ dài đoạn $BG = 6\\sqrt{2}$.',
        correct: false,
      },
      {
        key: 'b',
        text: '$\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = 0$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Tọa độ điểm $C$ là $(0; 6; 0)$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Nếu $K(0; m; n)$ là điểm thuộc mặt phẳng $(Oyz)$ sao cho $KG + KB$ đạt giá trị nhỏ nhất thì $m^2 + n^2 = \\dfrac{9}{8}$.',
        correct: true,
      },
    ],
    explanation:
      'Hình chóp tứ giác đều $S.ABCD$ có $SA = SB = AB = 3\\sqrt{2}$ nên $\\triangle SAB$ là tam giác đều cạnh $3\\sqrt{2}$.\n' +
      'Đáy $ABCD$ là hình vuông cạnh $3\\sqrt{2} \\Rightarrow AC = BD = 3\\sqrt{2} \\cdot \\sqrt{2} = 6 \\Rightarrow OA = OB = OC = OD = 3$.\n' +
      'Chiều cao $SO = \\sqrt{SA^2 - OA^2} = \\sqrt{18 - 9} = 3$.\n' +
      'Theo hình vẽ hệ trục tọa độ: $B(3; 0; 0)$, $D(-3; 0; 0)$, $C(0; 3; 0)$, $A(0; -3; 0)$, $S(0; 0; 3)$.\n' +
      'a) Sai: Trọng tâm $G$ của tam giác đều $SAB$ cạnh $3\\sqrt{2}$ có $BG = \\dfrac{2}{3} \\cdot \\dfrac{3\\sqrt{2} \\cdot \\sqrt{3}}{2} = \\sqrt{6} \\ne 6\\sqrt{2}$.\n' +
      'b) Sai: Vì $O$ là tâm hình vuông $ABCD$ nên tổng bốn vectơ $\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD} = \\vec{0}$ (vectơ không, không phải số thực $0$).\n' +
      'c) Sai: Do $OC = 3$ và $C$ nằm trên tia $Oy$ nên $C(0; 3; 0) \\ne (0; 6; 0)$.\n' +
      'd) Đúng: Ta có $G\\left(\\dfrac{0+3+0}{3}; \\dfrac{-3+0+0}{3}; \\dfrac{0+0+3}{3}\\right) = (1; -1; 1)$. Hai điểm $G(1; -1; 1)$ và $B(3; 0; 0)$ nằm cùng phía đối với mặt phẳng $(Oyz): x = 0$. Lấy điểm $G\'(-1; -1; 1)$ đối xứng với $G$ qua $(Oyz)$. Khi đó $KG + KB = KG\' + KB \\ge G\'B$, dấu bằng đạt tại $K = G\'B \\cap (Oyz)$. Phương trình đường thẳng $G\'B$: $(x; y; z) = (-1 + 4t; -1 + t; 1 - t)$. Cho $x = 0 \\Rightarrow t = \\dfrac{1}{4} \\Rightarrow K\\left(0; -\\dfrac{3}{4}; \\dfrac{3}{4}\\right)$. Suy ra $m^2 + n^2 = \\left(-\\dfrac{3}{4}\\right)^2 + \\left(\\dfrac{3}{4}\\right)^2 = \\dfrac{9}{8}$.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Điểm trung bình môn Toán cuối năm của các học sinh lớp $12A$ và $12B$ được thống kê trong bảng sau:\n' +
      'Xét tính đúng sai của các mệnh đề sau:',
    diagramType: 'DE20_TABLE_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Độ lệch chuẩn của mẫu số liệu lớp $12A$ (làm tròn đến hàng phần trăm) là $0,72$.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Số trung bình của mẫu số liệu lớp $12A$ lớn hơn số trung bình của mẫu số liệu lớp $12B$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Dựa vào độ lệch chuẩn của mẫu số liệu thống kê ghép nhóm, thì lớp $12A$ có điểm trung bình môn toán cuối năm ít phân tán hơn hơn lớp $12B$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Chọn ngẫu nhiên $2$ học sinh của lớp $12A$ và $1$ học sinh của lớp $12B$. Xác suất để tổng giá trị đại diện nhóm điểm của $2$ học sinh lớp $12A$ lớn hơn hoặc bằng $2$ lần giá trị đại diện nhóm điểm của học sinh lớp $12B$ bằng $\\dfrac{463}{780}$.',
        correct: false,
      },
    ],
    explanation:
      'Giá trị đại diện của các nhóm là $5,5; 6,5; 7,5; 8,5; 9,5$. Cỡ mẫu cả hai lớp đều là $n = 40$.\n' +
      '• Lớp $12A$: $\\bar{x}_{12A} = \\dfrac{1\\cdot 5,5 + 0\\cdot 6,5 + 11\\cdot 7,5 + 22\\cdot 8,5 + 6\\cdot 9,5}{40} = \\dfrac{332}{40} = 8,3$.\n' +
      'Phương sai $s_{12A}^2 = \\dfrac{1(5,5-8,3)^2 + 11(7,5-8,3)^2 + 22(8,5-8,3)^2 + 6(9,5-8,3)^2}{40} = \\dfrac{24,4}{40} = 0,61 \\Rightarrow s_{12A} = \\sqrt{0,61} \\approx 0,78$.\n' +
      '• Lớp $12B$: $\\bar{x}_{12B} = \\dfrac{6\\cdot 6,5 + 8\\cdot 7,5 + 14\\cdot 8,5 + 12\\cdot 9,5}{40} = \\dfrac{332}{40} = 8,3$.\n' +
      'Phương sai $s_{12B}^2 = \\dfrac{6(6,5-8,3)^2 + 8(7,5-8,3)^2 + 14(8,5-8,3)^2 + 12(9,5-8,3)^2}{40} = \\dfrac{42,4}{40} = 1,06 \\Rightarrow s_{12B} = \\sqrt{1,06} \\approx 1,03$.\n' +
      'a) Sai: Độ lệch chuẩn lớp $12A$ là $s_{12A} \\approx 0,78 \\ne 0,72$.\n' +
      'b) Sai: Hai lớp có số trung bình bằng nhau ($\\bar{x}_{12A} = \\bar{x}_{12B} = 8,3$).\n' +
      'c) Đúng: Vì $s_{12A} \\approx 0,78 < s_{12B} \\approx 1,03$ nên điểm trung bình môn Toán lớp $12A$ ít phân tán hơn lớp $12B$.\n' +
      'd) Sai: Số phần tử không gian mẫu $n(\\Omega) = C_{40}^2 \\cdot 40 = 31200$. Đánh chỉ số các nhóm từ $0$ đến $4$ (ứng với $5,5; 6,5; 7,5; 8,5; 9,5$), điều kiện tương đương $i + j \\ge 2k$. Đếm số cặp $(i, j)$ từ lớp $12A$ theo từng nhóm $k$ của $12B$: với $k = 1$ có $780$ cặp ($6 \\cdot 780 = 4680$); với $k = 2$ có $780 - 33 = 747$ cặp ($8 \\cdot 747 = 5976$); với $k = 3$ có $66 + 231 + 132 + 15 = 444$ cặp ($14 \\cdot 444 = 6216$); với $k = 4$ có $C_6^2 = 15$ cặp ($12 \\cdot 15 = 180$). Tổng số cách thuận lợi là $4680 + 5976 + 6216 + 180 = 17052$. Suy ra xác suất là $\\dfrac{17052}{31200} = \\dfrac{1421}{2600} \\ne \\dfrac{463}{780}$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Nhà máy $A$ chuyên sản xuất một loại sản phẩm cho nhà máy $B$. Hai nhà máy thỏa thuận rằng, hằng tháng $A$ cung cấp cho $B$ số lượng sản phẩm theo đơn đặt hàng của $B$ (tối đa $100$ tấn sản phẩm). Nếu số lượng đặt hàng là $x$ tấn sản phẩm thì giá bán cho mỗi tấn sản phẩm là $P(x) = 90 - 0,01x^2$ (triệu đồng). Chi phí để $A$ sản xuất $x$ tấn sản phẩm trong một tháng là $C(x) = 100 + 15x$ (triệu đồng) (gồm $100$ triệu đồng chi phí cố định và $15$ triệu đồng chi phí cho mỗi tấn sản phẩm). Hỏi $A$ bán cho $B$ bao nhiêu tấn sản phẩm mỗi tháng thì thu được lợi nhuận cao nhất?',
    correctAnswer: '50',
    explanation:
      'Với $x \\in [0; 100]$, doanh thu của nhà máy $A$ là $R(x) = x \\cdot P(x) = 90x - 0,01x^3$ (triệu đồng).\n' +
      'Lợi nhuận thu được là $L(x) = R(x) - C(x) = -0,01x^3 + 75x - 100$.\n' +
      'Đạo hàm $L\'(x) = -0,03x^2 + 75$. Cho $L\'(x) = 0 \\Leftrightarrow x^2 = 2500 \\Leftrightarrow x = 50$ (do $x \\in [0; 100]$).\n' +
      'Lập bảng biến thiên trên $[0; 100]$: $L\'(x) > 0$ trên $(0; 50)$ và $L\'(x) < 0$ trên $(50; 100)$, nên $L(x)$ đạt giá trị lớn nhất tại $x = 50$.\n' +
      'Vậy nhà máy $A$ cần bán cho $B$ đúng $50$ tấn sản phẩm mỗi tháng.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Cho hình chóp $S.ABC$ có đáy là tam giác đều cạnh bằng $1$ và $SA \\perp (ABC)$. Gọi $M, N$ là hai điểm lần lượt thuộc các cạnh $SB, SC$ sao cho $SM = 3MB$, $NC = 2NS$. Biết rằng $AN$ vuông góc với $CM$. Tính thể tích khối chóp $S.ABC$ (làm tròn kết quả đến hàng phần trăm)',
    correctAnswer: '0,16',
    explanation:
      'Đặt $SA = h > 0$. Ta có $\\overrightarrow{AS} \\cdot \\overrightarrow{AB} = \\overrightarrow{AS} \\cdot \\overrightarrow{AC} = 0$, $AB = AC = 1$ và $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 1 \\cdot 1 \\cdot \\cos 60^\\circ = \\dfrac{1}{2}$.\n' +
      'Từ $NC = 2NS \\Rightarrow \\overrightarrow{SN} = \\dfrac{1}{3}\\overrightarrow{SC} \\Rightarrow \\overrightarrow{AN} = \\dfrac{2}{3}\\overrightarrow{AS} + \\dfrac{1}{3}\\overrightarrow{AC}$.\n' +
      'Từ $SM = 3MB \\Rightarrow \\overrightarrow{SM} = \\dfrac{3}{4}\\overrightarrow{SB} \\Rightarrow \\overrightarrow{AM} = \\dfrac{1}{4}\\overrightarrow{AS} + \\dfrac{3}{4}\\overrightarrow{AB} \\Rightarrow \\overrightarrow{CM} = \\dfrac{1}{4}\\overrightarrow{AS} + \\dfrac{3}{4}\\overrightarrow{AB} - \\overrightarrow{AC}$.\n' +
      'Vì $AN \\perp CM$ nên $\\overrightarrow{AN} \\cdot \\overrightarrow{CM} = 0 \\Leftrightarrow \\dfrac{2}{12}h^2 + \\dfrac{3}{12}\\cdot \\dfrac{1}{2} - \\dfrac{1}{3} = 0 \\Leftrightarrow \\dfrac{1}{6}h^2 = \\dfrac{5}{24} \\Leftrightarrow h^2 = \\dfrac{5}{4} \\Rightarrow h = \\dfrac{\\sqrt{5}}{2}$.\n' +
      'Thể tích khối chóp $S.ABC$ là $V = \\dfrac{1}{3} S_{\\triangle ABC} \\cdot h = \\dfrac{1}{3} \\cdot \\dfrac{\\sqrt{3}}{4} \\cdot \\dfrac{\\sqrt{5}}{2} = \\dfrac{\\sqrt{15}}{24} \\approx 0,16$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Một chiếc Container được buộc vào móc $S$ của một chiếc cần cẩu bởi bốn sợi dây cáp không giãn $SA, SB, SC, SD$ có độ dài bằng nhau và cùng tạo với mặt phẳng $(ABCD)$ một góc bằng $45^\\circ$ (tham khảo hình vẽ bên dưới).\n' +
      'Chiếc cần cẩu kéo container lên thẳng đều theo phương thẳng đứng. Tính cường độ lực căng (đơn vị kN) của mỗi sợi dây cáp, biết rằng các lực căng $\\vec{F}_1, \\vec{F}_2, \\vec{F}_3, \\vec{F}_4$ trên mỗi sợi dây cáp đều có độ lớn bằng nhau và trọng lượng của chiếc container bằng $80\\text{ kN}$ (Kết quả làm tròn đến $1$ chữ số sau dấu phẩy).',
    diagramType: 'DE20_CONTAINER_P3_Q3',
    correctAnswer: '28,3',
    explanation:
      'Gọi $F = |\\vec{F}_1| = |\\vec{F}_2| = |\\vec{F}_3| = |\\vec{F}_4|$ (kN) là cường độ lực căng trên mỗi sợi dây cáp.\n' +
      'Do mỗi dây cáp tạo với mặt phẳng ngang $(ABCD)$ một góc $45^\\circ$ nên hình chiếu của mỗi lực căng lên phương thẳng đứng hướng lên trên có độ lớn $F \\sin 45^\\circ = \\dfrac{F\\sqrt{2}}{2}$.\n' +
      'Vì container được kéo lên thẳng đều nên hợp lực của $4$ lực căng cân bằng với trọng lực $\\vec{P}$ ($P = 80\\text{ kN}$):\n' +
      '$4 \\cdot F \\sin 45^\\circ = 80 \\Leftrightarrow 2\\sqrt{2}\\,F = 80 \\Leftrightarrow F = \\dfrac{80}{2\\sqrt{2}} = 20\\sqrt{2} \\approx 28,3\\text{ (kN)}$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Một vùng nông thôn dự định xây dựng một con kênh dài $100\\text{ m}$. Mặt cắt ngang dẫn nước của kênh là một hình thang cân có các góc ở đáy bằng $120^\\circ$ như hình vẽ.\n' +
      'Chi phí xây dựng đáy và hai mặt bên của kênh đều là $100$ ($) trên mỗi mét vuông. Để nâng cao khả năng dẫn nước của kênh, cần làm cho diện tích mặt cắt ngang dẫn nước lớn nhất có thể. Hiện có số vốn là $30000$ ($).\n' +
      'Khi diện tích mặt cắt ngang dẫn nước lớn nhất, độ sâu của kênh (tức chiều cao của hình thang) bằng bao nhiêu mét? (làm tròn kết quả đến hàng phần trăm)',
    diagramType: 'DE20_CANAL_P3_Q4',
    correctAnswer: '0,87',
    explanation:
      'Với số vốn $30000$ ($) và chi phí $100$ ($)/$\\text{m}^2$, tổng diện tích xây dựng đáy và hai mặt bên tối đa là $\\dfrac{30000}{100} = 300\\text{ m}^2$.\n' +
      'Vì con kênh dài $100\\text{ m}$ nên tổng độ dài đáy nhỏ $b$ và hai cạnh bên $x$ của mặt cắt ngang là $b + 2x = \\dfrac{300}{100} = 3\\text{ (m)} \\Rightarrow b = 3 - 2x$ ($0 < x < 1,5$).\n' +
      'Hình thang cân có góc ở đáy nhỏ bằng $120^\\circ$ nên cạnh bên hợp với phương ngang góc $60^\\circ$.\n' +
      'Chiều cao (độ sâu kênh): $h = x \\sin 60^\\circ = \\dfrac{x\\sqrt{3}}{2}$.\n' +
      'Đáy lớn của hình thang: $B = b + 2x\\cos 60^\\circ = b + x = 3 - x$.\n' +
      'Diện tích mặt cắt ngang: $S(x) = \\dfrac{b + B}{2} \\cdot h = \\dfrac{(3 - 2x) + (3 - x)}{2} \\cdot \\dfrac{x\\sqrt{3}}{2} = \\dfrac{3\\sqrt{3}}{4}(2x - x^2)$.\n' +
      'Ta có $2x - x^2 = 1 - (x - 1)^2 \\le 1$, đạt giá trị lớn nhất khi $x = 1\\text{ m}$.\n' +
      'Khi đó độ sâu của kênh là $h = \\dfrac{\\sqrt{3}}{2} \\approx 0,87\\text{ m}$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Một hình vuông có cạnh bằng $4$ được chia thành $16$ hình vuông có cạnh bằng $1$ và được tô màu như hình bên. Trong $10$ ô không được tô màu, người ta điền ngẫu nhiên các số tự nhiên từ $1$ đến $10$, mỗi ô một số.\n' +
      'Gọi $p$ là xác suất để không có hai số lẻ nào nằm ở hai ô kề nhau. Tính giá trị của $210p$.\n' +
      '(Quy ước hai ô chứa số được xem là kề nhau nếu chúng có chung một cạnh; các cách điền trùng nhau sau khi quay hình được xem là một cách.)',
    diagramType: 'DE20_GRID_P3_Q5',
    correctAnswer: '10',
    explanation:
      'Hình vuông tô màu có $10$ ô trắng được chia thành $2$ dãy rời nhau, mỗi dãy gồm $5$ ô nối tiếp nhau theo cạnh:\n' +
      '• Dãy 1 (góc trên-trái): $5$ ô nối liên tiếp thành đường gấp khúc độ dài $5$.\n' +
      '• Dãy 2 (góc dưới-phải): $5$ ô nối liên tiếp thành đường gấp khúc độ dài $5$.\n' +
      'Hình vẽ chỉ có đối xứng quay $180^\\circ$ (bậc $2$), và vì $10$ số từ $1$ đến $10$ đôi một khác nhau nên không có cách điền nào bất biến qua phép quay $180^\\circ$. Do đó khi đồng nhất các cách điền trùng nhau qua phép quay, cả số phần tử không gian mẫu và số kết quả thuận lợi đều giảm đi đúng $2$ lần (xác suất $p$ không đổi).\n' +
      'Trong $10$ số tự nhiên từ $1$ đến $10$ có $5$ số lẻ và $5$ số chẵn. Để không có hai số lẻ nào kề nhau, ta cần chọn $5$ ô trắng không kề nhau cho $5$ số lẻ:\n' +
      'Trên một dãy $5$ ô nối tiếp, tối đa chọn được $3$ ô không kề nhau (có $1$ cách là các ô vị trí $1, 3, 5$), và có $C_4^2 = 6$ cách chọn $2$ ô không kề nhau.\n' +
      'Vậy để chọn $5$ ô không kề nhau từ hai dãy, phải chọn $3$ ô ở một dãy và $2$ ô ở dãy còn lại: có $1 \\cdot 6 + 6 \\cdot 1 = 12$ cách chọn vị trí cho $5$ số lẻ.\n' +
      'Xác suất cần tìm là $p = \\dfrac{12 \\cdot 5! \\cdot 5! / 2}{10! / 2} = \\dfrac{12}{C_{10}^5} = \\dfrac{12}{252} = \\dfrac{1}{21}$.\n' +
      'Suy ra $210p = 210 \\cdot \\dfrac{1}{21} = 10$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Như hình vẽ, có một đường tròn $C_1$ tiếp xúc đồng thời với hai đường thẳng $l, m$. Gọi $C_2$ là đường tròn lớn hơn $C_1$, đi qua tâm của đường tròn $C_1$ và tiếp xúc đồng thời với hai đường thẳng $l, m$.\n' +
      'Tiếp tục quá trình như vậy, gọi $C_{k+1}$ là đường tròn lớn hơn $C_k$, đi qua tâm của đường tròn $C_k$ và tiếp xúc đồng thời với hai đường thẳng $l, m$.\n' +
      'Gọi diện tích của hình tròn $C_k$ là $S_k$. Biết $S_1 = 1$, $S_5 = 4$. Tính $S_1 + S_3 + S_5 + \\cdots + S_{19}$.\n' +
      '(Trong đó $k$ là số tự nhiên.)',
    diagramType: 'DE20_CIRCLES_P3_Q6',
    correctAnswer: '1023',
    explanation:
      'Gọi $I$ là giao điểm của hai đường thẳng $l, m$ và $2\\alpha$ là góc nhọn tạo bởi $l$ và $m$ ($0 < \\alpha < \\dfrac{\\pi}{2}$).\n' +
      'Tâm $O_k$ của mọi đường tròn $C_k$ (bán kính $r_k$) đều nằm trên tia phân giác của góc đó và thỏa mãn $IO_k = \\dfrac{r_k}{\\sin\\alpha}$.\n' +
      'Vì $C_{k+1}$ lớn hơn $C_k$ và đi qua tâm $O_k$ nên $O_k O_{k+1} = r_{k+1} \\Leftrightarrow IO_{k+1} - IO_k = r_{k+1} \\Leftrightarrow \\dfrac{r_{k+1} - r_k}{\\sin\\alpha} = r_{k+1}$.\n' +
      'Suy ra $\\dfrac{r_{k+1}}{r_k} = \\dfrac{1}{1 - \\sin\\alpha} = q$ (hằng số).\n' +
      'Do đó dãy diện tích $S_k = \\pi r_k^2$ lập thành một cấp số nhân với công bội $Q = q^2 > 1$.\n' +
      'Từ $S_1 = 1$ và $S_5 = S_1 \\cdot Q^4 = 4 \\Rightarrow Q^4 = 4 \\Rightarrow Q^2 = 2$.\n' +
      'Khi đó $S_1, S_3, S_5, \\ldots, S_{19}$ là một cấp số nhân gồm $10$ số hạng với số hạng đầu $S_1 = 1$ và công bội $Q^2 = 2$.\n' +
      'Vậy $S_1 + S_3 + S_5 + \\cdots + S_{19} = 1 \\cdot \\dfrac{2^{10} - 1}{2 - 1} = 1024 - 1 = 1023$.',
  },
];
