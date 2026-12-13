import { Question } from '../types';

export const QUESTIONS_DE23: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Hàm số nào sau đây nghịch biến trên $\\mathbb{R}$?',
    options: [
      { key: 'A', text: '$y = \\left(\\dfrac{2027}{2026}\\right)^x$.' },
      { key: 'B', text: '$y = \\log_{\\frac{1}{2}} x$.' },
      { key: 'C', text: '$y = \\dfrac{2x - 1}{x - 1}$.' },
      { key: 'D', text: '$y = e^{-x}$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Xét hàm số $y = e^{-x}$ có tập xác định $D = \\mathbb{R}$ và $y\' = -e^{-x} < 0, \\forall x \\in \\mathbb{R}$ nên hàm số nghịch biến trên $\\mathbb{R}$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = \\dfrac{ax + 2}{x + c}$ có đồ thị như hình sau đây. Tính giá trị của biểu thức $P = 2a - c$',
    diagramType: 'DE23_GRAPH_P1_Q2',
    options: [
      { key: 'A', text: '$4$.' },
      { key: 'B', text: '$-4$.' },
      { key: 'C', text: '$-5$.' },
      { key: 'D', text: '$5$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dựa vào đồ thị ta có:\n' +
      '• Đường tiệm cận đứng là $x = 2$ nên $-c = 2 \\Leftrightarrow c = -2$.\n' +
      '• Đường tiệm cận ngang là $y = 1$ nên $a = 1$.\n' +
      'Do đó $P = 2a - c = 2 \\cdot 1 - (-2) = 4$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Cho hình hộp $ABCD.A\'B\'C\'D\'$. Chọn đẳng thức đúng',
    diagramType: 'DE23_BOX_P1_Q3',
    options: [
      { key: 'A', text: '$\\overrightarrow{AC\'} = \\overrightarrow{AB} + \\overrightarrow{AB\'} + \\overrightarrow{AD}$.' },
      { key: 'B', text: '$\\overrightarrow{DB\'} = \\overrightarrow{DA} + \\overrightarrow{DD\'} + \\overrightarrow{DB}$.' },
      { key: 'C', text: '$\\overrightarrow{DB\'} = \\overrightarrow{DA} + \\overrightarrow{DD\'} + \\overrightarrow{DC}$.' },
      { key: 'D', text: '$\\overrightarrow{AC\'} = \\overrightarrow{AC} + \\overrightarrow{AB} + \\overrightarrow{AD}$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Theo quy tắc hình hộp xuất phát từ đỉnh $D$, ba cạnh kề của hình hộp là $DA, DC, DD\'$ và đường chéo là $DB\'$, nên:\n' +
      '$\\overrightarrow{DB\'} = \\overrightarrow{DA} + \\overrightarrow{DD\'} + \\overrightarrow{DC}$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ trục tọa độ $Oxyz$, cho điểm $M$ có hình chiếu vuông góc lên mặt phẳng $(Oxy)$ và $(Oxz)$ lần lượt là $M_1(-2; 3; 0)$ và $M_2(-2; 0; 5)$. Tọa độ của điểm $M$ là',
    options: [
      { key: 'A', text: '$M(-2; -3; 5)$.' },
      { key: 'B', text: '$M(2; -3; 5)$.' },
      { key: 'C', text: '$M(2; -5; 3)$.' },
      { key: 'D', text: '$M(-2; 3; 5)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Điểm $M(x; y; z)$ có hình chiếu vuông góc lên $(Oxy)$ là $M_1(x; y; 0) = (-2; 3; 0)$ và lên $(Oxz)$ là $M_2(x; 0; z) = (-2; 0; 5)$.\n' +
      'Suy ra $x = -2, y = 3, z = 5$, tức là $M(-2; 3; 5)$.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ trục tọa độ $Oxyz$, cho hai vector $\\vec{a} = (1; -2; 1)$, $\\vec{b} = (-2; 1; 1)$. Góc giữa hai vector $\\vec{a}$ và $\\vec{b}$ là',
    options: [
      { key: 'A', text: '$30^\\circ$.' },
      { key: 'B', text: '$120^\\circ$.' },
      { key: 'C', text: '$60^\\circ$.' },
      { key: 'D', text: '$150^\\circ$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $\\vec{a} \\cdot \\vec{b} = 1 \\cdot (-2) + (-2) \\cdot 1 + 1 \\cdot 1 = -3$.\n' +
      '$|\\vec{a}| = \\sqrt{1^2 + (-2)^2 + 1^2} = \\sqrt{6}$; $|\\vec{b}| = \\sqrt{(-2)^2 + 1^2 + 1^2} = \\sqrt{6}$.\n' +
      '$\\cos(\\vec{a}, \\vec{b}) = \\dfrac{-3}{\\sqrt{6} \\cdot \\sqrt{6}} = -\\dfrac{1}{2} \\Rightarrow (\\vec{a}, \\vec{b}) = 120^\\circ$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Gọi $\\alpha, \\beta$ ($\\alpha > \\beta$) là hai nghiệm của phương trình $x^2 - 2\\sqrt{3}x + 2 = 0$. Biết $\\tan\\theta = \\dfrac{\\alpha - \\beta}{\\alpha + \\beta}$. Giá trị của $\\theta$ là (với $-\\dfrac{\\pi}{2} < \\theta < \\dfrac{\\pi}{2}$)',
    options: [
      { key: 'A', text: '$\\dfrac{\\pi}{6}$.' },
      { key: 'B', text: '$\\dfrac{\\pi}{4}$.' },
      { key: 'C', text: '$\\dfrac{\\pi}{3}$.' },
      { key: 'D', text: '$-\\dfrac{\\pi}{4}$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Theo định lý Vi-et, $\\alpha + \\beta = 2\\sqrt{3}$, $\\alpha\\beta = 2$.\n' +
      'Suy ra $(\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta = 12 - 8 = 4$. Vì $\\alpha > \\beta$ nên $\\alpha - \\beta = 2$.\n' +
      'Do đó $\\tan\\theta = \\dfrac{2}{2\\sqrt{3}} = \\dfrac{1}{\\sqrt{3}}$. Vì $-\\dfrac{\\pi}{2} < \\theta < \\dfrac{\\pi}{2}$ nên $\\theta = \\dfrac{\\pi}{6}$.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cô Hải thống kê đường kính thân gỗ của một số cây xoan đào $6$ năm tuổi được trồng ở một lâm trường như sau.\nKhoảng biến thiên của mẫu số liệu ghép nhóm trên là',
    diagramType: 'DE23_TABLE_P1_Q7',
    options: [
      { key: 'A', text: '$30$.' },
      { key: 'B', text: '$25$.' },
      { key: 'C', text: '$18$.' },
      { key: 'D', text: '$5$.' },
    ],
    correctAnswer: 'A',
    explanation: 'Khoảng biến thiên của mẫu số liệu ghép nhóm trên là $R = 70 - 40 = 30$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Đường tiệm cận đứng của đồ thị hàm số $y = \\dfrac{2x + 3}{x - 1}$ là',
    options: [
      { key: 'A', text: '$x = 2$.' },
      { key: 'B', text: '$y = 1$.' },
      { key: 'C', text: '$y = 2$.' },
      { key: 'D', text: '$x = 1$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Mẫu số bằng $0$ khi $x - 1 = 0 \\Leftrightarrow x = 1$ (không là nghiệm của tử số). Do đó đường tiệm cận đứng của đồ thị hàm số là $x = 1$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho cấp số cộng $(a_n)$ thỏa mãn $a_1 = 2a_5$, $a_8 + a_{12} = -6$. Giá trị của $a_2$ bằng',
    options: [
      { key: 'A', text: '$17$.' },
      { key: 'B', text: '$19$.' },
      { key: 'C', text: '$21$.' },
      { key: 'D', text: '$23$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Gọi $d$ là công sai của cấp số cộng $(a_n)$.\n' +
      'Từ $a_1 = 2a_5 \\Rightarrow a_1 = 2(a_1 + 4d) \\Rightarrow a_1 + 8d = 0$ (1).\n' +
      'Theo tính chất cấp số cộng, $a_8 + a_{12} = 2a_{10} = -6 \\Rightarrow a_{10} = -3 \\Rightarrow a_1 + 9d = -3$ (2).\n' +
      'Từ (1) và (2) suy ra $d = -3, a_1 = 24$. Vậy $a_2 = a_1 + d = 24 - 3 = 21$.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong các căn bậc bốn của $4$, gọi số thực dương là $a$; trong các căn bậc sáu của $k$, gọi số thực dương là $b$; trong các căn bậc ba của $7$, gọi số thực là $c$.\nCó bao nhiêu số tự nhiên $k$ để $a < b < c$?',
    options: [
      { key: 'A', text: '$35$.' },
      { key: 'B', text: '$40$.' },
      { key: 'C', text: '$45$.' },
      { key: 'D', text: '$50$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $a = \\sqrt[4]{4}$, $b = \\sqrt[6]{k}$, $c = \\sqrt[3]{7}$.\n' +
      'Vì $a, b, c > 0$ nên $a < b < c \\Leftrightarrow a^{12} < b^{12} < c^{12} \\Leftrightarrow 4^3 < k^2 < 7^4 \\Leftrightarrow 64 < k^2 < 49^2 \\Leftrightarrow 8^2 < k^2 < 49^2$.\n' +
      'Vì $k$ là số tự nhiên nên $k \\in \\{9; 10; \\dots; 48\\}$. Số giá trị của $k$ là $48 - 9 + 1 = 40$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $f(x) = \\begin{cases} \\dfrac{\\sqrt{x+1} - 2}{x - 3} & \\text{khi } x > 3 \\\\ mx + 2 & \\text{khi } x \\le 3 \\end{cases}$. Tìm giá trị của tham số $m$ để hàm số $f(x)$ liên tục trên $\\mathbb{R}$.',
    options: [
      { key: 'A', text: '$\\dfrac{1}{12}$.' },
      { key: 'B', text: '$-\\dfrac{7}{4}$.' },
      { key: 'C', text: '$\\dfrac{1}{4}$.' },
      { key: 'D', text: '$-\\dfrac{7}{12}$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Hàm số liên tục trên $(-\\infty; 3)$ và $(3; +\\infty)$. Xét tính liên tục tại $x = 3$:\n' +
      'Ta có $f(3) = 3m + 2 = \\lim_{x \\to 3^-} f(x)$ và $\\lim_{x \\to 3^+} f(x) = \\lim_{x \\to 3^+} \\dfrac{\\sqrt{x+1} - 2}{x - 3} = \\lim_{x \\to 3^+} \\dfrac{1}{\\sqrt{x+1} + 2} = \\dfrac{1}{4}$.\n' +
      'Để hàm số liên tục trên $\\mathbb{R}$ thì $3m + 2 = \\dfrac{1}{4} \\Leftrightarrow m = -\\dfrac{7}{12}$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Bạn Bình có một tấm bìa hình vuông cạnh $40\\text{ cm}$. Bạn muốn cắt bỏ ở bốn góc bốn hình vuông nhỏ bằng nhau để gấp và dán lại thành một hộp hình hộp chữ nhật không có nắp (tham khảo hình vẽ).\nĐể hộp có thể tích lớn nhất thì độ dài cạnh của hình vuông nhỏ bị cắt là:',
    diagramType: 'DE23_BOX_CUT_P1_Q12',
    options: [
      { key: 'A', text: '$6\\text{ cm}$.' },
      { key: 'B', text: '$5\\text{ cm}$.' },
      { key: 'C', text: '$\\dfrac{20}{3}\\text{ cm}$.' },
      { key: 'D', text: '$\\dfrac{10}{3}\\text{ cm}$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Gọi $x\\text{ (cm)}$ là độ dài cạnh hình vuông nhỏ bị cắt ($0 < x < 20$).\n' +
      'Thể tích của hộp là $V(x) = (40 - 2x)^2 \\cdot x = 2 \\cdot [2x(20 - x)(20 - x)]$.\n' +
      'Theo bất đẳng thức AM-GM: $2x(20 - x)(20 - x) \\le \\left(\\dfrac{2x + (20 - x) + (20 - x)}{3}\\right)^3 = \\left(\\dfrac{40}{3}\\right)^3$.\n' +
      'Đẳng thức xảy ra khi $2x = 20 - x \\Leftrightarrow x = \\dfrac{20}{3}\\text{ cm}$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText: 'Cho hàm số $y = \\dfrac{-x^2 + 5x - 7}{x - 2}$, có đồ thị $(C)$.',
    statements: [
      {
        key: 'a',
        text: 'Hàm số nghịch biến trên $(-\\infty; 1)$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Khoảng cách giữa hai điểm cực trị của đồ thị $(C)$ bằng $2\\sqrt{5}$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Đồ thị hàm số có tiệm cận xiên là đường thẳng $y = -x - 3$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Giá trị nhỏ nhất của hàm số trên đoạn $\\left[-2027; \\dfrac{3}{2}\\right]$ bằng $3$.',
        correct: true,
      },
    ],
    explanation:
      '• a) Đúng: Tập xác định $D = \\mathbb{R} \\setminus \\{2\\}$. Ta có $y\' = \\dfrac{-x^2 + 4x - 3}{(x - 2)^2} = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$. Do $y\' < 0$ trên $(-\\infty; 1)$ và $(3; +\\infty)$ nên hàm số nghịch biến trên $(-\\infty; 1)$.\n' +
      '• b) Đúng: Hai điểm cực trị là $A(1; 3)$ và $B(3; -1)$, suy ra $AB = \\sqrt{(3 - 1)^2 + (-1 - 3)^2} = 2\\sqrt{5}$.\n' +
      '• c) Sai: Chia đa thức ta được $y = -x + 3 - \\dfrac{1}{x - 2}$, nên tiệm cận xiên là đường thẳng $y = -x + 3$.\n' +
      '• d) Đúng: Trên $\\left[-2027; \\dfrac{3}{2}\\right]$, hàm số nghịch biến trên $[-2027; 1]$ và đồng biến trên $\\left[1; \\dfrac{3}{2}\\right]$, do đó $\\min_{\\left[-2027; \\frac{3}{2}\\right]} y = f(1) = 3$.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Khảo sát thời gian tập thể dục mỗi ngày (tính theo phút) của $32$ người thuộc hai câu lạc bộ: CLB Yoga và CLB Gym. Kết quả được thu thập và tổng hợp trong bảng tần số ghép nhóm sau:',
    diagramType: 'DE23_TABLE_P2_Q2',
    statements: [
      {
        key: 'a',
        text: 'Khoảng biến thiên của mẫu số liệu ghép nhóm cho cả $32$ người là $R = 100$ (phút).',
        correct: true,
      },
      {
        key: 'b',
        text: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm cho cả $32$ người là $60$ (phút).',
        correct: false,
      },
      {
        key: 'c',
        text: 'Mức độ tập luyện của những người ở CLB Yoga ổn định (đồng đều) hơn CLB Gym.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Chọn ngẫu nhiên $4$ người từ $32$ người trên. Xác suất để trong $4$ người được chọn có cả thành viên của cả hai CLB Yoga và Gym, đồng thời có đúng $2$ người tập thể dục từ $110$ phút trở lên là $\\dfrac{4388}{35960}$.',
        correct: true,
      },
    ],
    explanation:
      '• a) Đúng: $R = 130 - 30 = 100$ (phút).\n' +
      '• b) Sai: Với $n = 32$, $Q_1 \\in [50; 70)$ có $Q_1 = 50 + \\dfrac{8 - 6}{4} \\cdot 20 = 60$; $Q_3 \\in [90; 110)$ có $Q_3 = 90 + \\dfrac{24 - 22}{4} \\cdot 20 = 100$. Suy ra $\\Delta_Q = Q_3 - Q_1 = 40$ (phút).\n' +
      '• c) Đúng: Cả hai CLB đều có số trung bình $\\bar{x}_A = \\bar{x}_B = 80$ (phút). Phương sai của CLB Yoga là $s_A^2 = 550$, của CLB Gym là $s_B^2 = 850$. Vì $s_A^2 < s_B^2$ nên CLB Yoga tập luyện ổn định hơn.\n' +
      '• d) Đúng: Nhóm từ $110$ phút trở lên có $6$ người ($2$ Yoga, $4$ Gym); nhóm còn lại có $26$ người ($14$ Yoga, $12$ Gym). Số cách chọn thỏa mãn là $C_6^2 C_{26}^2 - C_2^2 C_{14}^2 - C_4^2 C_{12}^2 = 4875 - 91 - 396 = 4388$. Không gian mẫu $n(\\Omega) = C_{32}^4 = 35960$. Xác suất là $\\dfrac{4388}{35960}$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Một hãng công nghệ dự định tung ra thị trường một loại tai nghe không dây mới. Chi phí sản xuất mỗi chiếc tai nghe là $500$ nghìn đồng với giá bán ra niêm yết là $1,2$ triệu đồng. Bộ phận bán hàng ước tính rằng, số lượng tai nghe bán ra được $n(x)$ phụ thuộc vào chi phí quảng cáo $x$ (đơn vị: triệu đồng) theo công thức $n(x) = A + 30\\ln(1 + x)$. Biết rằng nếu chi $(e^3 - 1)$ triệu đồng cho quảng cáo thì bán được $190$ sản phẩm.',
    statements: [
      {
        key: 'a',
        text: '$A = 100$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Hàm lợi nhuận của hãng (tính theo triệu đồng) là $L(x) = 70 + 21\\ln(1 + x) - 2x$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Khi chi phí quảng cáo đang ở mức $6$ triệu đồng thì lợi nhuận đạt $99$ triệu đồng (kết quả làm tròn đến hàng đơn vị).',
        correct: false,
      },
      {
        key: 'd',
        text: 'Để đạt lợi nhuận lớn nhất thì số tiền chi cho quảng cáo là $19,766$ triệu đồng (kết quả làm tròn đến hàng phần nghìn).',
        correct: false,
      },
    ],
    explanation:
      'Đổi $500$ nghìn đồng $= 0,5$ triệu đồng ($x \\ge 0$).\n' +
      '• a) Đúng: $n(e^3 - 1) = A + 30\\ln(e^3) = A + 90 = 190 \\Rightarrow A = 100$.\n' +
      '• b) Sai: Lợi nhuận $L(x) = (1,2 - 0,5)n(x) - x = 0,7[100 + 30\\ln(1 + x)] - x = 70 + 21\\ln(1 + x) - x$.\n' +
      '• c) Sai: $L(6) = 70 + 21\\ln 7 - 6 \\approx 104,864 \\approx 105$ (triệu đồng).\n' +
      '• d) Sai: $L\'(x) = \\dfrac{21}{1 + x} - 1 = \\dfrac{20 - x}{1 + x} = 0 \\Leftrightarrow x = 20$. Lợi nhuận lớn nhất đạt được khi chi $20$ triệu đồng cho quảng cáo.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong không gian $Oxyz$, cho tứ diện $ABCD$ với $A(0; 0; 0)$, $B(4; 0; 0)$, $C(0; 4; 0)$, $D(0; 0; 6)$.\nMột hình hộp chữ nhật được nội tiếp trong tứ diện $ABCD$, có một đỉnh là $A$, đáy là hình vuông nằm trong mặt phẳng $(Oxy)$, các cạnh song song với các trục tọa độ. Gọi $h$ là chiều cao của hình hộp ($0 < h < 6$) và $Q_h$ là đỉnh của hình hộp thuộc mặt $BCD$.',
    diagramType: 'DE23_TETRA_BOX_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Tam giác $BCD$ cân tại $D$ và có diện tích bằng $4\\sqrt{22}$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Thể tích của tứ diện $ABCD$ bằng $24$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Điểm $Q_h$ có tọa độ $Q_h\\left(2 - \\dfrac{h}{3}; 2 - \\dfrac{h}{3}; h\\right)$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Thể tích của hình hộp đạt giá trị lớn nhất bằng $\\dfrac{32}{9}$ khi $h = 2$.',
        correct: true,
      },
    ],
    explanation:
      '• a) Đúng: $BD = CD = \\sqrt{4^2 + 6^2} = 2\\sqrt{13}$ nên $\\triangle BCD$ cân tại $D$. Trung điểm $M$ của $BC$ là $M(2; 2; 0)$, $BC = 4\\sqrt{2}$, $DM = \\sqrt{2^2 + 2^2 + 6^2} = 2\\sqrt{11} \\Rightarrow S_{BCD} = \\dfrac{1}{2} BC \\cdot DM = 4\\sqrt{22}$.\n' +
      '• b) Sai: $V_{ABCD} = \\dfrac{1}{6} AB \\cdot AC \\cdot AD = \\dfrac{1}{6} \\cdot 4 \\cdot 4 \\cdot 6 = 16 \\ne 24$.\n' +
      '• c) Đúng: Gọi cạnh đáy hình hộp là $u > 0$, khi đó $Q_h(u; u; h) \\in (BCD): \\dfrac{x}{4} + \\dfrac{y}{4} + \\dfrac{z}{6} = 1 \\Rightarrow \\dfrac{u}{2} + \\dfrac{h}{6} = 1 \\Rightarrow u = 2 - \\dfrac{h}{3}$. Vậy $Q_h\\left(2 - \\dfrac{h}{3}; 2 - \\dfrac{h}{3}; h\\right)$.\n' +
      '• d) Đúng: $V(h) = h\\left(2 - \\dfrac{h}{3}\\right)^2$ với $0 < h < 6$. Có $V\'(h) = \\dfrac{1}{3}(h - 2)(h - 6) = 0 \\Leftrightarrow h = 2 \\Rightarrow V_{\\max} = V(2) = 2 \\cdot \\left(\\dfrac{4}{3}\\right)^2 = \\dfrac{32}{9}$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Trong hình lập phương $ABCD.A_1B_1C_1D_1$ có cạnh bằng $4$, $E, F$ lần lượt là các điểm động trên các đoạn thẳng $BB_1$, $BD_1$, điểm $O$ là tâm của mặt bên $BCC_1B_1$, khi đó giá trị nhỏ nhất của chu vi tam giác $OEF$ bằng bao nhiêu? (làm tròn kết quả đến hàng phần trăm)',
    correctAnswer: '5,23',
    explanation:
      'Gọi $M$ là tâm mặt bên $ABB_1A_1$. Do tính đối xứng của hình lập phương qua mặt phẳng $(A_1BCD_1)$, với mọi $F \\in BD_1$ ta có $FO = FM$.\n' +
      'Khi đó chu vi $\\triangle OEF$ là $OE + EF + FO = OE + EF + FM$.\n' +
      'Trải phẳng mặt bên $(BCC_1B_1)$ quanh $BB_1$ về cùng mặt phẳng với $(B_1D_1B)$, rồi trải phẳng mặt $(A_1D_1B)$ quanh $BD_1$ về cùng mặt phẳng với $(B_1D_1B)$.\n' +
      'Kẻ $OS \\perp BC$ tại $S$, ta có $OS = BS = 2$ và $MB = 2\\sqrt{2}$ (nằm trên đường thẳng $BC$ kéo dài sau khi trải phẳng).\n' +
      'Suy ra $OE + EF + FM \\ge OM = \\sqrt{MS^2 + OS^2} = \\sqrt{(2\\sqrt{2} + 2)^2 + 2^2} = 2\\sqrt{4 + 2\\sqrt{2}} \\approx 5,23$.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho hàm số bậc ba $f(x) = ax^3 + bx^2 + cx + d$ ($a \\ne 0$) đồng biến trên $\\mathbb{R}$, đồng thời tồn tại tiếp tuyến vuông góc với trục $Oy$. Biết $a + b \\ne 0$, khi đó tập giá trị của $\\dfrac{c}{a + b}$ là $\\mathbb{R} \\setminus (p_0; q_0)$, tính $3p_0 + q_0$.',
    correctAnswer: '-4',
    explanation:
      'Hàm số đồng biến trên $\\mathbb{R}$ và tồn tại tiếp tuyến vuông góc với $Oy$ (tức tiếp tuyến nằm ngang, $f\'(x) = 0$ có nghiệm) khi và chỉ khi $f\'(x) = 3ax^2 + 2bx + c \\ge 0, \\forall x \\in \\mathbb{R}$ và $\\Delta\' = b^2 - 3ac = 0$, tức là $a > 0$ và $b^2 = 3ac$.\n' +
      '• Khi $b = 0 \\Rightarrow c = 0 \\Rightarrow \\dfrac{c}{a + b} = 0$.\n' +
      '• Khi $b > 0$: $b = \\sqrt{3ac}$ ($a, c > 0$). Đặt $t = \\sqrt{\\dfrac{a}{c}} > 0$, ta có $\\dfrac{c}{a + b} = \\dfrac{1}{t^2 + \\sqrt{3}t} \\in (0; +\\infty)$.\n' +
      '• Khi $b < 0$: $b = -\\sqrt{3ac}$ ($a, c > 0$). Đặt $t = \\sqrt{\\dfrac{a}{c}} > 0$, ta có $t^2 - \\sqrt{3}t \\in \\left[-\\dfrac{3}{4}; +\\infty\\right) \\setminus \\{0\\}$, suy ra $\\dfrac{c}{a + b} = \\dfrac{1}{t^2 - \\sqrt{3}t} \\in \\left(-\\infty; -\\dfrac{4}{3}\\right] \\cup (0; +\\infty)$.\n' +
      'Tổng hợp lại, tập giá trị của $\\dfrac{c}{a + b}$ là $\\left(-\\infty; -\\dfrac{4}{3}\\right] \\cup [0; +\\infty) = \\mathbb{R} \\setminus \\left(-\\dfrac{4}{3}; 0\\right)$.\n' +
      'Do đó $p_0 = -\\dfrac{4}{3}, q_0 = 0 \\Rightarrow 3p_0 + q_0 = -4$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Như hình vẽ, trong không gian với hệ trục tọa độ $Oxyz$ (đơn vị: m), cho hình chữ nhật $ABCD$ có $CD = 4AD = 4\\sqrt{3}$. Qua $CD$ dựng mặt phẳng $(\\alpha)$ sao cho $(ABCD) \\perp (\\alpha)$. Chọn hệ trục tọa độ sao cho đỉnh $D$ trùng với gốc tọa độ $O$, các véc-tơ $\\overrightarrow{DC}$, $\\overrightarrow{DA}$ lần lượt cùng hướng với các véc-tơ $\\vec{i}$, $\\vec{k}$ và tia $Oy$ nằm trong mặt phẳng $(\\alpha)$.\nĐiểm $P$ thuộc mặt phẳng $(\\alpha)$ và góc giữa hai đường thẳng $AP$ và $CD$ bằng $\\dfrac{\\pi}{3}$. Giá trị nhỏ nhất của $BP$ bằng bao nhiêu?',
    diagramType: 'DE23_RECT_PLANE_P3_Q3',
    correctAnswer: '6',
    explanation:
      'Ta có $D(0; 0; 0)$, $A(0; 0; \\sqrt{3})$, $C(4\\sqrt{3}; 0; 0)$, $B(4\\sqrt{3}; 0; \\sqrt{3})$.\n' +
      'Vì $P \\in (\\alpha) = (Oxy)$ nên $P(x; y; 0) \\Rightarrow \\overrightarrow{AP} = (x; y; -\\sqrt{3})$, $\\overrightarrow{DC} = (4\\sqrt{3}; 0; 0)$.\n' +
      'Góc giữa $AP$ và $CD$ bằng $\\dfrac{\\pi}{3}$ nên $\\dfrac{|x|}{\\sqrt{x^2 + y^2 + 3}} = \\dfrac{1}{2} \\Leftrightarrow 4x^2 = x^2 + y^2 + 3 \\Leftrightarrow y^2 = 3x^2 - 3$ (với $|x| \\ge 1$).\n' +
      'Khi đó $BP = \\sqrt{(x - 4\\sqrt{3})^2 + y^2 + 3} = \\sqrt{x^2 - 8\\sqrt{3}x + 51 + (3x^2 - 3)} = \\sqrt{4(x - \\sqrt{3})^2 + 36} \\ge 6$.\n' +
      'Đẳng thức xảy ra khi $x = \\sqrt{3}$. Vậy $BP_{\\min} = 6$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho một bảng ô vuông $5 \\times 5$. Gọi $A$ là đỉnh dưới bên trái và $B$ là đỉnh trên bên phải của bảng. Từ $A$ đến $B$, vẽ hai đường đi $p$ và $q$ dọc theo các cạnh của ô vuông, trong đó mỗi bước chỉ được đi sang phải hoặc lên trên. Hai đường đi chỉ được gặp nhau tại $A$ và $B$. Phần gồm các ô vuông nằm giữa hai đường $p, q$ được tô màu như hình minh họa.\nHai cách tô được xem là khác nhau nếu có ít nhất một ô được tô ở cách này nhưng không được tô ở cách kia. Hỏi có bao nhiêu cách tô khác nhau?',
    diagramType: 'DE23_GRID_PATHS_P3_Q4',
    correctAnswer: '1764',
    explanation:
      'Gọi $p$ là đường phía trên và $q$ là đường phía dưới. Vì hai đường chỉ gặp nhau tại $A(0; 0)$ và $B(5; 5)$, bỏ bước đầu và bước cuối của mỗi đường thì:\n' +
      '$p: (0; 1) \\to (4; 5)$ và $q: (1; 0) \\to (5; 4)$ là hai đường đi không giao nhau.\n' +
      '• Tổng số cặp đường $(p, q)$ tùy ý là $C_8^4 \\cdot C_8^4 = 70^2 = 4900$.\n' +
      '• Số cặp đường $(p, q)$ có giao nhau (theo nguyên lý phản xạ / Lindström–Gessel–Viennot, hoán đổi phần sau điểm giao đầu tiên để thu được cặp đường $(0; 1) \\to (5; 4)$ và $(1; 0) \\to (4; 5)$) là $C_8^3 \\cdot C_8^3 = 56^2 = 3136$.\n' +
      'Vậy số cách tô màu khác nhau là $4900 - 3136 = 1764$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Như hình vẽ, cho hyperbol $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$ có hai tiêu điểm $F(c; 0)$, $F\'(-c; 0)$ với $c > 0$ và độ dài trục thực bằng $6$. Cho đường tròn $(C)$ có tâm $A(0; 5)$ và bán kính bằng $1$.\nĐiểm $P$ di động trên nhánh hyperbol nằm trong góc phần tư thứ nhất, điểm $Q$ di động trên đường tròn $(C)$. Biết giá trị nhỏ nhất của $PQ + PF\'$ bằng $12$. Tính $a^2 + 3b^2$.',
    diagramType: 'DE23_HYPERBOLA_P3_Q5',
    correctAnswer: '54',
    explanation:
      'Độ dài trục thực bằng $6 \\Rightarrow 2a = 6 \\Rightarrow a = 3$.\n' +
      'Với $P$ thuộc nhánh phải của hyperbol, ta có $PF\' - PF = 2a = 6 \\Rightarrow PF\' = PF + 6$.\n' +
      'Do đó $PQ + PF\' = PQ + PF + 6 \\ge (AF - R) + 6 = AF - 1 + 6 = \\sqrt{c^2 + 25} + 5$.\n' +
      'Đẳng thức xảy ra khi $P, Q$ nằm trên đoạn $AF$. Theo giả thiết $\\sqrt{c^2 + 25} + 5 = 12 \\Rightarrow c^2 + 25 = 49 \\Rightarrow c^2 = 24$.\n' +
      'Suy ra $b^2 = c^2 - a^2 = 24 - 9 = 15$. Vậy $a^2 + 3b^2 = 9 + 3 \\cdot 15 = 54$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Có $4$ học sinh $A, B, C, D$. Phân phối hết $6$ chiếc mũ màu đen và $6$ chiếc mũ màu trắng cho $4$ học sinh theo các điều kiện sau. Các chiếc mũ cùng màu được xem là không phân biệt.\na) Mỗi học sinh nhận được ít nhất $1$ chiếc mũ.\nb) Học sinh $A$ nhận được ít nhất $4$ chiếc mũ màu đen.\nc) Có đúng $2$ học sinh, trong đó có $A$, nhận được số mũ màu đen nhiều hơn số mũ màu trắng.\nHỏi có bao nhiêu cách phân phối?',
    diagramType: 'DE23_HATS_P3_Q6',
    correctAnswer: '201',
    explanation:
      'Theo điều kiện b) và c), số mũ đen $A$ nhận chỉ có thể là $4$ hoặc $5$ (vì cần thêm $1$ học sinh khác có nhiều mũ đen hơn mũ trắng).\n' +
      'Gọi số mũ trắng của $A, B, C, D$ lần lượt là $a, b, c, d \\ge 0$ với $a + b + c + d = 6$.\n' +
      '• Trường hợp 1: $A$ nhận $5$ mũ đen, $1$ mũ đen còn lại giao cho $1$ trong $3$ bạn $B, C, D$ ($3$ cách). Giả sử $B$ nhận $1$ mũ đen $\\Rightarrow a \\le 4, b = 0, c \\ge 1, d \\ge 1$. Đặt $c\' = c - 1, d\' = d - 1 \\ge 0 \\Rightarrow a + c\' + d\' = 4$ có $C_6^2 = 15$ nghiệm. Trường hợp này có $3 \\cdot 15 = 45$ cách.\n' +
      '• Trường hợp 2: $A$ nhận $4$ mũ đen, $2$ mũ đen còn lại giao cho cùng $1$ bạn ($3$ cách). Giả sử $B$ nhận $2$ mũ đen $\\Rightarrow a \\le 3, b \\le 1, c \\ge 1, d \\ge 1$.\n' +
      '  - Nếu $b = 1$: $a + c\' + d\' = 3$ có $C_5^2 = 10$ nghiệm.\n' +
      '  - Nếu $b = 0$: $a + c\' + d\' = 4$ với $a \\le 3$ có $C_6^2 - 1 = 14$ nghiệm.\n' +
      '  Trường hợp này có $3(10 + 14) = 72$ cách.\n' +
      '• Trường hợp 3: $A$ nhận $4$ mũ đen, $2$ mũ đen còn lại giao cho $2$ bạn khác nhau ($C_3^2 = 3$ cách). Giả sử $B, C$ mỗi bạn nhận $1$ mũ đen $\\Rightarrow a \\le 3, d \\ge 1$ và trong $b, c$ có đúng $1$ số bằng $0$ ($2$ khả năng). Giả sử $c = 0, b \\ge 1 \\Rightarrow a + b\' + d\' = 4$ với $a \\le 3$ có $C_6^2 - 1 = 14$ nghiệm. Trường hợp này có $3 \\cdot 2 \\cdot 14 = 84$ cách.\n' +
      'Vậy tổng số cách phân phối là $45 + 72 + 84 = 201$.',
  },
];
