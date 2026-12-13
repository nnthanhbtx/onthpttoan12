import { Question } from '../types';

export const QUESTIONS_DE30: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Kết quả khảo sát cân nặng của một thùng táo ở một lô hàng cho trong bảng sau.\n' +
      'Khoảng biến thiên $R$ của mẫu số liệu ghép nhóm trên là.',
    diagramType: 'DE30_TABLE_P1_Q1',
    options: [
      { key: 'A', text: '$R = 5$.' },
      { key: 'B', text: '$R = 24$.' },
      { key: 'C', text: '$R = 10$.' },
      { key: 'D', text: '$R = 25$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Khoảng biến thiên của mẫu số liệu ghép nhóm trên là $R = 175 - 150 = 25\\text{ (g)}$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Trong các hàm số sau đây, hàm số nào có đồ thị như hình vẽ.',
    diagramType: 'DE30_GRAPH_P1_Q2',
    options: [
      { key: 'A', text: '$y = -x^3 + 3x$.' },
      { key: 'B', text: '$y = -x^3 + 3x + 1$.' },
      { key: 'C', text: '$y = x^3 - 3x + 1$.' },
      { key: 'D', text: '$y = -x^3 + 2$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Quan sát đồ thị: nhánh cuối đi xuống nên hệ số $a < 0$ (loại C); đồ thị cắt trục tung tại $(0; 1)$ nên hệ số tự do bằng $1$ (loại A và D). Vậy hàm số cần tìm là $y = -x^3 + 3x + 1$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Giá trị lớn nhất của hàm số $y = x^3 - 3x + 1$ trên đoạn $[-2; 0]$',
    options: [
      { key: 'A', text: '$1$.' },
      { key: 'B', text: '$3$.' },
      { key: 'C', text: '$-1$.' },
      { key: 'D', text: '$2$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $y\' = 3x^2 - 3$. Giải $y\' = 0 \\Leftrightarrow x = 1 \\notin [-2; 0]$ hoặc $x = -1 \\in [-2; 0]$.\n' +
      'Tính giá trị: $y(-2) = -1$, $y(-1) = 3$, $y(0) = 1$.\n' +
      'Vậy giá trị lớn nhất của hàm số trên đoạn $[-2; 0]$ là $y(-1) = 3$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Tọa độ điểm cực tiểu của đồ thị hàm số $y = \\dfrac{1}{3}x^3 - 2x^2 + 3x - 1$ là',
    options: [
      { key: 'A', text: '$\\left(4; \\dfrac{7}{3}\\right)$.' },
      { key: 'B', text: '$(3; -1)$.' },
      { key: 'C', text: '$\\left(1; \\dfrac{7}{3}\\right)$.' },
      { key: 'D', text: '$(0; -1)$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $y\' = x^2 - 4x + 3 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$; $y\'\' = 2x - 4$.\n' +
      'Vì $y\'\'(3) = 2 > 0$ nên hàm số đạt cực tiểu tại $x = 3$ với $y_{\\text{CT}} = y(3) = -1$.\n' +
      'Vậy tọa độ điểm cực tiểu của đồ thị hàm số là $(3; -1)$.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Tập nghiệm của bất phương trình $\\left(\\dfrac{1}{8}\\right)^{x - 1} \\ge 128$ là',
    options: [
      { key: 'A', text: '$\\left(-\\infty; \\dfrac{8}{3}\\right]$.' },
      { key: 'B', text: '$\\left[\\dfrac{1}{8}; +\\infty\\right)$.' },
      { key: 'C', text: '$\\left(-\\infty; -\\dfrac{4}{3}\\right]$.' },
      { key: 'D', text: '$\\left(-\\infty; -\\dfrac{10}{3}\\right]$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ta có $\\left(\\dfrac{1}{8}\\right)^{x - 1} \\ge 128 \\Leftrightarrow 2^{-3x + 3} \\ge 2^7 \\Leftrightarrow -3x + 3 \\ge 7 \\Leftrightarrow 3x \\le -4 \\Leftrightarrow x \\le -\\dfrac{4}{3}$.\n' +
      'Vậy tập nghiệm của bất phương trình là $\\left(-\\infty; -\\dfrac{4}{3}\\right]$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian cho hai điểm $A(-1; 2; 3)$, $B(0; 1; 1)$ độ dài đoạn $AB$ bằng',
    options: [
      { key: 'A', text: '$\\sqrt{12}$.' },
      { key: 'B', text: '$\\sqrt{6}$.' },
      { key: 'C', text: '$\\sqrt{10}$.' },
      { key: 'D', text: '$\\sqrt{8}$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $AB = \\sqrt{(0 + 1)^2 + (1 - 2)^2 + (1 - 3)^2} = \\sqrt{1 + 1 + 4} = \\sqrt{6}$.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Biết diện tích xung quanh của một hình nón bằng $2\\pi$, hình khai triển mặt xung quanh của hình nón là một nửa hình tròn. Khi đó chiều cao của hình nón bằng',
    diagramType: 'DE30_CONE_P1_Q7',
    options: [
      { key: 'A', text: '$\\sqrt{3}$.' },
      { key: 'B', text: '$\\dfrac{\\sqrt{6}}{2}$.' },
      { key: 'C', text: '$2$.' },
      { key: 'D', text: '$3$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Gọi bán kính đáy của hình nón là $r$, độ dài đường sinh là $l$.\n' +
      'Vì hình khai triển mặt xung quanh là một nửa hình tròn bán kính $l$ nên độ dài cung của nửa hình tròn bằng chu vi đáy: $\\pi l = 2\\pi r \\Rightarrow l = 2r$.\n' +
      'Mặt khác $S_{xq} = \\pi r l = 2\\pi \\Rightarrow \\pi r \\cdot 2r = 2\\pi \\Rightarrow r^2 = 1 \\Rightarrow r = 1, l = 2$.\n' +
      'Vậy chiều cao của hình nón là $h = \\sqrt{l^2 - r^2} = \\sqrt{2^2 - 1^2} = \\sqrt{3}$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian $Oxyz$, cho $A(1; 0; 1)$. Tìm tọa độ điểm $C$ thỏa mãn $\\overrightarrow{AC} = (0; 6; 1)$',
    options: [
      { key: 'A', text: '$C(-1; 6; -1)$.' },
      { key: 'B', text: '$C(1; 6; 2)$.' },
      { key: 'C', text: '$C(1; 6; 0)$.' },
      { key: 'D', text: '$C(-1; -6; -2)$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gọi $C(x; y; z)$, ta có $\\overrightarrow{AC} = (x - 1; y; z - 1) = (0; 6; 1) \\Leftrightarrow x = 1, y = 6, z = 2$.\n' +
      'Vậy $C(1; 6; 2)$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = \\dfrac{ax + b}{x + 1}$ ($a, b \\in \\mathbb{R}$) có bảng biến thiên như sau:\n' +
      'Số giá trị nguyên của $b \\in [-2; 3]$ bằng',
    diagramType: 'DE30_BBT_P1_Q9',
    options: [
      { key: 'A', text: '$6$.' },
      { key: 'B', text: '$10$.' },
      { key: 'C', text: '$4$.' },
      { key: 'D', text: '$5$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Từ tiệm cận ngang $y = 2$, suy ra $a = 2$. Khi đó $y\' = \\dfrac{2 - b}{(x + 1)^2}$.\n' +
      'Theo bảng biến thiên, $y\' > 0 \\Leftrightarrow 2 - b > 0 \\Leftrightarrow b < 2$.\n' +
      'Kết hợp $b \\in [-2; 3]$ và $b \\in \\mathbb{Z}$ ta được $b \\in \\{-2; -1; 0; 1\\}$. Vậy có $4$ giá trị nguyên của $b$.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho cấp số cộng $(a_n)$ có số hạng đầu $a_1 = 2$, công sai $d = 12$. Giữa mỗi hai số hạng liên tiếp của $(a_n)$ chèn thêm $3$ số để tạo thành một cấp số cộng mới $(b_n)$. Khi đó $b_n =$',
    options: [
      { key: 'A', text: '$4n - 2$.' },
      { key: 'B', text: '$3n - 1$.' },
      { key: 'C', text: '$3n$.' },
      { key: 'D', text: '$2n + 1$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Khi chèn thêm $3$ số giữa mỗi hai số hạng liên tiếp, mỗi khoảng công sai $d = 12$ được chia thành $4$ khoảng bằng nhau nên công sai mới là $d\' = \\dfrac{d}{4} = \\dfrac{12}{4} = 3$.\n' +
      'Với $b_1 = a_1 = 2$, ta có $b_n = b_1 + (n - 1)d\' = 2 + 3(n - 1) = 3n - 1$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho tứ diện $ABCD$. Gọi $M, N$ lần lượt là trung điểm của $AB, CD$ và $G$ là trung điểm của $MN$. Trong các khẳng định sau, khẳng định nào sai?',
    options: [
      { key: 'A', text: '$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\vec{0}$.' },
      { key: 'B', text: '$\\overrightarrow{GM} + \\overrightarrow{GN} = \\vec{0}$.' },
      { key: 'C', text: '$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} + \\overrightarrow{MD} = 4\\overrightarrow{MG}$.' },
      { key: 'D', text: '$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{GD}$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Theo quy tắc trung điểm: $\\overrightarrow{GA} + \\overrightarrow{GB} = 2\\overrightarrow{GM}$, $\\overrightarrow{GC} + \\overrightarrow{GD} = 2\\overrightarrow{GN}$ và $\\overrightarrow{GM} + \\overrightarrow{GN} = \\vec{0}$ (nên A, B đúng).\n' +
      'Ta có $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} + \\overrightarrow{MD} = \\vec{0} + 2\\overrightarrow{MN} = 4\\overrightarrow{MG}$ (nên C đúng).\n' +
      'Từ A suy ra $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = -\\overrightarrow{GD} \\ne \\overrightarrow{GD}$, vậy D sai.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Hình “Huyền đồ” được ghép bởi bốn tam giác vuông bằng nhau và một hình vuông nhỏ để tạo thành một hình vuông lớn (như hình vẽ). Biết diện tích hình vuông nhỏ bằng $1$, diện tích hình vuông lớn bằng $13$. Gọi $\\theta$ là góc nhọn nhỏ hơn của tam giác vuông. Khi đó $\\tan 2\\theta =$',
    diagramType: 'DE30_HUYENDO_P1_Q12',
    options: [
      { key: 'A', text: '$\\dfrac{2}{3}$.' },
      { key: 'B', text: '$\\dfrac{4}{3}$.' },
      { key: 'C', text: '$-\\dfrac{12}{5}$.' },
      { key: 'D', text: '$\\dfrac{12}{5}$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Cạnh hình vuông lớn bằng $\\sqrt{13}$, cạnh hình vuông nhỏ bằng $1$. Gọi hai cạnh góc vuông của mỗi tam giác vuông là $x$ và $x + 1$ ($x > 0$).\n' +
      'Theo định lý Pythagore: $x^2 + (x + 1)^2 = 13 \\Leftrightarrow x^2 + x - 6 = 0 \\Rightarrow x = 2$.\n' +
      'Hai cạnh góc vuông là $2$ và $3$, nên $\\tan\\theta = \\dfrac{2}{3}$.\n' +
      'Suy ra $\\tan 2\\theta = \\dfrac{2\\tan\\theta}{1 - \\tan^2\\theta} = \\dfrac{\\frac{4}{3}}{1 - \\frac{4}{9}} = \\dfrac{12}{5}$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trên một bảng quảng cáo, người ta mắc hai hệ thống bóng đèn. Hệ thống I gồm $2$ bóng mắc nối tiếp, hệ thống II gồm $2$ bóng mắc song song. Khả năng bị hỏng của mỗi bóng đèn sau $6$ giờ thắp sáng liên tục là $0,15$. Biết tình trạng của mỗi bóng đèn là độc lập.',
    statements: [
      {
        key: 'a',
        text: 'Xác suất cả hai hệ thống bị hỏng (không sáng), kết quả được làm tròn đến hàng phần nghìn $\\approx 0,026$.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Xác suất để hệ thống I bị hỏng (không sáng) bằng: $0,5775$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Xác suất để hệ thống II hoạt động (có đèn sáng) bằng: $0,9775$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Xác suất để hệ thống II bị hỏng (không sáng) bằng: $0,0225$.',
        correct: true,
      },
    ],
    explanation:
      '• Gọi $A$ là biến cố hệ thống I bị hỏng (ít nhất $1$ bóng hỏng): $P(A) = 1 - 0,85^2 = 0,2775 \\Rightarrow$ b) sai.\n' +
      '• Gọi $B$ là biến cố hệ thống II bị hỏng (cả $2$ bóng đều hỏng): $P(B) = 0,15^2 = 0,0225 \\Rightarrow$ d) đúng.\n' +
      '• Xác suất hệ thống II hoạt động (có đèn sáng) là $P(\\overline{B}) = 1 - 0,0225 = 0,9775 \\Rightarrow$ c) đúng.\n' +
      '• Xác suất cả hai hệ thống bị hỏng là $P(AB) = P(A) \\cdot P(B) = 0,2775 \\cdot 0,0225 \\approx 0,006 \\ne 0,026 \\Rightarrow$ a) sai.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong không gian $Oxyz$, cho khối $ABCDEF$ như hình vẽ với $A(6; 3; 0)$, $B(0; 6; 0)$, $C(3; 0; 0)$, $D(6; 3; 6)$, $E(0; 6; 6)$, $F(3; 0; 12)$. Gọi $M$ là trung điểm của $DE$.',
    diagramType: 'DE30_SOLID_P2_Q2',
    statements: [
      {
        key: 'a',
        text: 'Tam giác $ABC$ cân tại $B$ và có diện tích bằng $\\dfrac{27}{2}$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Thể tích của khối $ABCDEF$ bằng $108$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Điểm $Q$ di động trên đoạn $AD$. Khi đó diện tích tam giác $BQE$ không đổi và bằng $9\\sqrt{5}$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Diện tích tam giác $CMF$ bằng $24$.',
        correct: false,
      },
    ],
    explanation:
      'a) Đúng. Ta có $AB = \\sqrt{(-6)^2 + 3^2} = 3\\sqrt{5}$, $BC = \\sqrt{3^2 + (-6)^2} = 3\\sqrt{5}$, nên $\\Delta ABC$ cân tại $B$. Trong mặt phẳng $Oxy$, $\\overrightarrow{BA} = (6; -3; 0)$, $\\overrightarrow{BC} = (3; -6; 0) \\Rightarrow S_{\\Delta ABC} = \\dfrac{1}{2}|6(-6) - (-3)\\cdot 3| = \\dfrac{27}{2}$.\n' +
      'b) Đúng. Lấy $C\'(3; 0; 6) \\in CF$. Khối $ABCDEF$ gồm lăng trụ đứng $ABC.DEC\'$ chiều cao $6$ (thể tích $V_1 = \\dfrac{27}{2}\\cdot 6 = 81$) và khối chóp $F.DEC\'$ chiều cao $FC\' = 6$ (thể tích $V_2 = \\dfrac{1}{3}\\cdot\\dfrac{27}{2}\\cdot 6 = 27$). Tổng thể tích $V = 81 + 27 = 108$.\n' +
      'c) Đúng. Vì $AD \\parallel BE$, $BE = 6$ và khoảng cách giữa hai đường thẳng song song $AD, BE$ là $AB = 3\\sqrt{5}$, nên với mọi $Q \\in AD$ ta có $S_{\\Delta BQE} = \\dfrac{1}{2} \\cdot 6 \\cdot 3\\sqrt{5} = 9\\sqrt{5}$.\n' +
      'd) Sai. Ta có $M\\left(3; \\dfrac{9}{2}; 6\\right)$ và $CF = 12$ nằm trên đường thẳng $x = 3, y = 0$. Hình chiếu của $M$ lên $CF$ là $N(3; 0; 6)$ có $MN = \\dfrac{9}{2}$, nên $S_{\\Delta CMF} = \\dfrac{1}{2} \\cdot 12 \\cdot \\dfrac{9}{2} = 27 \\ne 24$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Hình dạng như hình vẽ gọi là “khối cầu tam giác”. Lớp trên cùng có $1$ quả cầu, lớp thứ hai có $3$ quả cầu, lớp thứ ba có $6$ quả cầu, $\\dots$ Gọi số quả cầu ở lớp thứ $n$ là $a_n$, tổng số quả cầu của $n$ lớp tính từ trên xuống là $S_n$.',
    diagramType: 'DE30_SPHERES_P2_Q3',
    statements: [
      {
        key: 'a',
        text: '$S_4 = 20$.',
        correct: true,
      },
      {
        key: 'b',
        text: '$a_{n+1} - a_n = n$.',
        correct: false,
      },
      {
        key: 'c',
        text: '$a_n = \\dfrac{n(n + 1)}{2}$.',
        correct: true,
      },
      {
        key: 'd',
        text: '$a_n \\ge \\ln(n!) + n$.',
        correct: true,
      },
    ],
    explanation:
      'Ta có $a_1 = 1$, $a_2 = 1 + 2 = 3$, $a_3 = 1 + 2 + 3 = 6$, $a_4 = 1 + 2 + 3 + 4 = 10$, tổng quát $a_n = 1 + 2 + \\dots + n = \\dfrac{n(n + 1)}{2}$.\n' +
      '• a) Đúng: $S_4 = a_1 + a_2 + a_3 + a_4 = 1 + 3 + 6 + 10 = 20$.\n' +
      '• b) Sai: $a_{n+1} - a_n = n + 1 \\ne n$.\n' +
      '• c) Đúng.\n' +
      '• d) Đúng: Với mọi $k \\ge 1$, ta có bất đẳng thức $\\ln k \\le k - 1$. Cộng theo $k = 1, 2, \\dots, n$ thu được $\\ln(n!) = \\sum_{k=1}^n \\ln k \\le \\sum_{k=1}^n (k - 1) = \\dfrac{n(n - 1)}{2} = a_n - n \\Rightarrow a_n \\ge \\ln(n!) + n$.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText: 'Cho hàm số $f(x) = \\dfrac{2e^x - 3}{e^x + 1}$.',
    statements: [
      {
        key: 'a',
        text: 'Tồn tại $x_0 \\in \\mathbb{R}$ sao cho $f(x_0) = -\\dfrac{5}{2}$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Đồ thị của hàm số $f(x)$ có tâm đối xứng.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Đồ thị $y = f(x)$ có duy nhất một tiếp tuyến có hệ số góc bằng $\\sqrt{3}$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Tồn tại các số thực $a, b$ sao cho khi xét hàm số $f(x)$ trên đoạn $[a; b]$ thì tập giá trị của hàm số là $\\left[\\dfrac{a}{2}; \\dfrac{b}{2}\\right]$.',
        correct: true,
      },
    ],
    explanation:
      'Ta viết $f(x) = 2 - \\dfrac{5}{e^x + 1}$.\n' +
      '• a) Đúng: $f(x_0) = -\\dfrac{5}{2} \\Leftrightarrow \\dfrac{5}{e^{x_0} + 1} = \\dfrac{9}{2} \\Leftrightarrow e^{x_0} = \\dfrac{1}{9} > 0 \\Leftrightarrow x_0 = -\\ln 9 \\in \\mathbb{R}$.\n' +
      '• b) Đúng: $f(-x) + f(x) = 4 - \\left(\\dfrac{5e^x}{e^x + 1} + \\dfrac{5}{e^x + 1}\\right) = -1$ với mọi $x \\in \\mathbb{R}$, nên đồ thị nhận điểm $\\left(0; -\\dfrac{1}{2}\\right)$ làm tâm đối xứng.\n' +
      '• c) Sai: $f\'(x) = \\dfrac{5e^x}{(e^x + 1)^2} = \\dfrac{5}{e^x + e^{-x} + 2} \\le \\dfrac{5}{4} < \\sqrt{3}$ với mọi $x$, nên không có tiếp tuyến nào có hệ số góc bằng $\\sqrt{3}$.\n' +
      '• d) Đúng: Xét $g(x) = f(x) - \\dfrac{x}{2}$. Ta có $g(0) = -\\dfrac{1}{2} < 0$, $g(2) = 2 - \\dfrac{5}{e^2 + 1} - 1 \\approx 0,40 > 0$ và $\\lim_{x \\to \\pm\\infty} g(x) = \\mp\\infty$, nên phương trình $f(x) = \\dfrac{x}{2}$ có ba nghiệm thực phân biệt. Chọn hai nghiệm $a < b$; vì $f(x)$ đồng biến trên $\\mathbb{R}$ nên tập giá trị trên $[a; b]$ là $[f(a); f(b)] = \\left[\\dfrac{a}{2}; \\dfrac{b}{2}\\right]$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Trong không gian tọa độ, cho điểm $A(9; 0; 5)$ và elip $\\dfrac{x^2}{9} + y^2 = 1$ nằm trên mặt phẳng $Oxy$. Với điểm $P$ thuộc elip, hãy tìm giá trị lớn nhất của $AP$.',
    correctAnswer: '13',
    explanation:
      'Điểm $P(x; y; 0)$ thuộc elip trên $(Oxy)$ nên $y^2 = 1 - \\dfrac{x^2}{9}$ với $x \\in [-3; 3]$.\n' +
      'Ta có $AP^2 = (x - 9)^2 + y^2 + (0 - 5)^2 = (x - 9)^2 + 1 - \\dfrac{x^2}{9} + 25 = \\dfrac{8}{9}x^2 - 18x + 107 = f(x)$.\n' +
      'Đạo hàm $f\'(x) = \\dfrac{16}{9}x - 18 < 0$ với mọi $x \\in [-3; 3]$, nên $f(x)$ nghịch biến trên $[-3; 3]$.\n' +
      'Suy ra $AP_{\\max} = \\sqrt{f(-3)} = \\sqrt{8 + 54 + 107} = \\sqrt{169} = 13$ (đạt khi $P(-3; 0; 0)$).',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Trong toán học, khoảng cách suy rộng là một trong những khái niệm cơ bản của giải tích. Trong mặt phẳng tọa độ vuông góc, với hai điểm $P_1(x_1; y_1)$ và $P_2(x_2; y_2)$, định nghĩa $|P_1P_2|_t = \\max\\left\\{\\dfrac{|x_1 - x_2|}{1 + |x_1 - x_2|}; \\dfrac{|y_1 - y_2|}{1 + |y_1 - y_2|}\\right\\}$ và gọi $|P_1P_2|_t$ là “khoảng cách $t$” giữa hai điểm $P_1$ và $P_2$, trong đó $\\max\\{p; q\\}$ biểu thị số lớn hơn trong hai số $p, q$.\n' +
      'Cho $P_0(x_0; y_0)$ là một điểm cố định trong mặt phẳng, $r > 0$. Tập hợp tất cả các điểm trong mặt phẳng có “khoảng cách $t$” đến $P_0$ bằng $r$ được gọi là “đường tròn $t$” tâm $P_0$, bán kính $r$. Khi đó, diện tích của hình phẳng giới hạn bởi “đường tròn $t$” tâm $O$, bán kính $\\dfrac{1}{3}$ bằng ______.',
    correctAnswer: '1',
    explanation:
      'Điểm $P(x; y)$ thuộc “đường tròn $t$” tâm $O(0; 0)$, bán kính $\\dfrac{1}{3}$ khi và chỉ khi $\\max\\left\\{\\dfrac{|x|}{1 + |x|}; \\dfrac{|y|}{1 + |y|}\\right\\} = \\dfrac{1}{3}$.\n' +
      'Vì hàm số $h(u) = \\dfrac{u}{1 + u}$ đồng biến trên $[0; +\\infty)$ và $h(u) = \\dfrac{1}{3} \\Leftrightarrow u = \\dfrac{1}{2}$, phương trình tương đương với $\\max\\{|x|; |y|\\} = \\dfrac{1}{2}$.\n' +
      'Tập hợp các điểm $P(x; y)$ là biên của hình vuông giới hạn bởi $x = \\pm\\dfrac{1}{2}$, $y = \\pm\\dfrac{1}{2}$, có cạnh bằng $1$.\n' +
      'Vậy diện tích hình phẳng giới hạn bởi “đường tròn $t$” là $1 \\cdot 1 = 1$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Hai điểm $P, Q$ cùng xuất phát tại một điểm $A$ trên đường tròn có chu vi bằng $100$ và chuyển động cùng chiều trên đường tròn.\n' +
      'Sau $t$ giây kể từ khi xuất phát, quãng đường mà hai điểm $P, Q$ đi được lần lượt là $t^3 + t^2$ và $3t^2 + 4t$. Trong khoảng thời gian $0 < t < 10$, hai điểm $P, Q$ gặp nhau bao nhiêu lần?',
    diagramType: 'DE30_CIRCLE_P3_Q3',
    correctAnswer: '8',
    explanation:
      'Gọi $f(t) = (t^3 + t^2) - (3t^2 + 4t) = t^3 - 2t^2 - 4t$ là hiệu quãng đường đi được sau $t$ giây.\n' +
      'Hai điểm gặp nhau khi và chỉ khi $f(t) = 100k$ ($k \\in \\mathbb{Z}$).\n' +
      'Ta có $f\'(t) = 3t^2 - 4t - 4 = (3t + 2)(t - 2)$. Với $t \\in (0; 10)$, $f\'(t) = 0 \\Leftrightarrow t = 2$.\n' +
      'Hàm số $f(t)$ giảm từ $f(0) = 0$ xuống $f(2) = -8$ (chưa đạt $-100$), sau đó tăng liên tục từ $-8$ lên $f(10) = 760$.\n' +
      'Do đó trên khoảng $(0; 10)$, $f(t)$ nhận các bội của $100$ là $0, 100, 200, 300, 400, 500, 600, 700$, mỗi giá trị đúng $1$ lần. Vậy hai điểm gặp nhau tất cả $8$ lần.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Như hình vẽ, hình lập phương $ABCD.A_1B_1C_1D_1$ có cạnh bằng $2\\sqrt{2}$. Điểm $P$ chuyển động trên biên và trong hình vuông $ABCD$, đồng thời thỏa mãn $A_1P \\le 3$. Khi đó giá trị nhỏ nhất của thể tích tứ diện $A_1.PBD$ bằng bao nhiêu? (không làm tròn các phép tính trung gian, làm tròn kết quả cuối cùng đến hàng phần trăm)',
    diagramType: 'DE30_CUBE_P3_Q4',
    correctAnswer: '1,89',
    explanation:
      'Vì $AA_1 \\perp (ABCD)$ nên $AP = \\sqrt{A_1P^2 - AA_1^2} \\le \\sqrt{3^2 - (2\\sqrt{2})^2} = 1$.\n' +
      'Do đó $P$ thuộc phần tư hình tròn tâm $A$, bán kính $1$ nằm trong hình vuông $ABCD$.\n' +
      'Gọi $O = AC \\cap BD$. Vì hình vuông $ABCD$ cạnh $2\\sqrt{2}$ nên $AC = BD = 4$ và $AO = 2$, $AO \\perp BD$.\n' +
      'Khoảng cách nhỏ nhất từ $P$ đến $BD$ là $d_{\\min} = AO - AP_{\\max} = 2 - 1 = 1$, nên $\\min S_{\\Delta PBD} = \\dfrac{1}{2} \\cdot 4 \\cdot 1 = 2$.\n' +
      'Vậy thể tích nhỏ nhất của tứ diện $A_1.PBD$ là $V_{\\min} = \\dfrac{1}{3} \\cdot 2 \\cdot 2\\sqrt{2} = \\dfrac{4\\sqrt{2}}{3} \\approx 1,89$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Trong phim hoạt hình thiếu nhi, có một con nhện có $8$ chân, với $8$ chiếc tất và $8$ chiếc giày tương ứng với $8$ chân. Con nhện muốn mang hết tất và giày. Khi đó số thứ tự mang tất và giày khác nhau bằng $T$. Tính $\\dfrac{8T}{12!}$.\n' +
      'Biết rằng ở mỗi chân, con nhện phải mang tất trước rồi mới mang giày, đồng thời mỗi chiếc tất và mỗi chiếc giày chỉ tương ứng với đúng một chân.',
    diagramType: 'DE30_SPIDER_P3_Q5',
    correctAnswer: '1365',
    explanation:
      'Có $16$ vật (gồm $8$ chiếc tất và $8$ chiếc giày) nên không xét điều kiện có $16!$ cách sắp xếp thứ tự.\n' +
      'Với mỗi chân, chỉ có $1$ trong $2$ thứ tự tương đối giữa tất và giày là thỏa mãn (“tất trước giày”). Vì $8$ chân độc lập nhau nên số thứ tự hợp lệ là $T = \\dfrac{16!}{2^8}$.\n' +
      'Suy ra $\\dfrac{8T}{12!} = \\dfrac{8 \\cdot 16!}{2^8 \\cdot 12!} = \\dfrac{16 \\cdot 15 \\cdot 14 \\cdot 13}{32} = 1365$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho một bảng ô vuông kích thước $5 \\times 5$ gồm $25$ ô đơn vị. Người ta xếp $7$ quân cờ giống nhau vào $25$ ô của bảng sao cho mỗi ô chứa nhiều nhất một quân cờ. Hai cách xếp được coi là như nhau nếu tập hợp các ô chứa cờ trên bảng là trùng nhau. Có bao nhiêu cách xếp thỏa mãn đồng thời hai điều kiện sau:\n' +
      '• Trên mỗi hàng có ít nhất một quân cờ và trên mỗi cột có ít nhất một quân cờ;\n' +
      '• Có đúng một hàng chứa $3$ quân cờ và đúng một cột chứa $3$ quân cờ?',
    diagramType: 'DE30_GRID_P3_Q6',
    correctAnswer: '2200',
    explanation:
      'Vì tổng là $7$ quân cờ, mỗi hàng/cột có ít nhất $1$ quân cờ và có đúng $1$ hàng, $1$ cột chứa $3$ quân cờ nên phân bố số quân cờ theo hàng và theo cột đều bắt buộc là $(3, 1, 1, 1, 1)$.\n' +
      'Chọn hàng $R^*$ chứa $3$ quân cờ và cột $C^*$ chứa $3$ quân cờ: có $5 \\times 5 = 25$ cách.\n' +
      '• Trường hợp 1: Ô giao điểm $(R^*, C^*)$ có quân cờ. Chọn thêm $2$ cột trên $R^*$ ($C_4^2 = 6$ cách) và $2$ hàng trên $C^*$ ($C_4^2 = 6$ cách). Còn lại đúng $2$ hàng và $2$ cột chưa có cờ, đặt $2$ quân cờ còn lại theo song ánh có $2! = 2$ cách.\n' +
      'Số cách ở TH1: $N_1 = 25 \\times 6 \\times 6 \\times 2 = 1800$.\n' +
      '• Trường hợp 2: Ô giao điểm $(R^*, C^*)$ không có quân cờ. Chọn $3$ cột trên $R^*$ ($C_4^3 = 4$ cách) và $3$ hàng trên $C^*$ ($C_4^3 = 4$ cách). Còn đúng $1$ hàng và $1$ cột chưa có cờ nên quân cờ thứ $7$ có đúng $1$ vị trí.\n' +
      'Số cách ở TH2: $N_2 = 25 \\times 4 \\times 4 \\times 1 = 400$.\n' +
      'Tổng số cách xếp thỏa mãn là $N = 1800 + 400 = 2200$.',
  },
];
