import { Question } from '../types';

export const QUESTIONS_DE22: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$. Cạnh $SA$ vuông góc với mặt đáy và có độ dài $2a$. Thể tích của khối chóp $S.BCD$ bằng:',
    options: [
      { key: 'A', text: '$\\dfrac{a^3}{8}$.' },
      { key: 'B', text: '$\\dfrac{a^3}{4}$.' },
      { key: 'C', text: '$\\dfrac{2a^3}{3}$.' },
      { key: 'D', text: '$\\dfrac{a^3}{3}$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Diện tích tam giác $BCD$ là $S_{BCD} = \\dfrac{1}{2} a^2$.\n' +
      'Thể tích khối chóp $S.BCD$ là $V_{S.BCD} = \\dfrac{1}{3} SA \\cdot S_{BCD} = \\dfrac{1}{3} \\cdot 2a \\cdot \\dfrac{1}{2}a^2 = \\dfrac{a^3}{3}$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Gọi $S_n$ là tổng $n$ số hạng đầu của cấp số cộng $(a_n)$. Biết $S_3 = 6$, $S_5 = -5$. Khi đó $S_6$ bằng',
    options: [
      { key: 'A', text: '$-20$.' },
      { key: 'B', text: '$-15$.' },
      { key: 'C', text: '$-10$.' },
      { key: 'D', text: '$-5$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gọi $a_1$ là số hạng đầu và $d$ là công sai của cấp số cộng $(a_n)$.\n' +
      'Theo giả thiết: $\\begin{cases} S_3 = 3a_1 + 3d = 6 \\\\ S_5 = 5a_1 + 10d = -5 \\end{cases} \\Leftrightarrow \\begin{cases} a_1 + d = 2 \\\\ a_1 + 2d = -1 \\end{cases} \\Leftrightarrow \\begin{cases} a_1 = 5 \\\\ d = -3 \\end{cases}$.\n' +
      'Do đó $S_6 = 6a_1 + 15d = 6 \\cdot 5 + 15 \\cdot (-3) = -15$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian $Oxyz$ cho ba véc tơ $\\vec{a} = (2; -1; 0), \\vec{b} = (-1; -3; 2), \\vec{c} = (-2; -4; -3)$. Toạ độ của véc tơ $\\vec{u} = 2\\vec{a} - 3\\vec{b} + \\vec{c}$.',
    options: [
      { key: 'A', text: '$(-3; -7; -9)$.' },
      { key: 'B', text: '$(5; 3; -9)$.' },
      { key: 'C', text: '$(-5; -3; 9)$.' },
      { key: 'D', text: '$(3; 7; 9)$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Ta có $\\vec{u} = 2\\vec{a} - 3\\vec{b} + \\vec{c} = (4 + 3 - 2; -2 + 9 - 4; 0 - 6 - 3) = (5; 3; -9)$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(-2; 3; 4)$ lên trục $Oy$ là điểm nào?',
    options: [
      { key: 'A', text: '$M_1(-2; 0; 0)$.' },
      { key: 'B', text: '$M_2(0; 3; 0)$.' },
      { key: 'C', text: '$M_3(0; 0; 4)$.' },
      { key: 'D', text: '$M_4(-2; 0; 4)$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Hình chiếu vuông góc của điểm $M(x_0; y_0; z_0)$ trên trục $Oy$ là điểm $(0; y_0; 0)$.\n' +
      'Áp dụng cho $M(-2; 3; 4)$, ta được hình chiếu vuông góc lên trục $Oy$ là $M_2(0; 3; 0)$.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Bất phương trình $\\log_2(x - 1) \\le 3$ có tập nghiệm là',
    options: [
      { key: 'A', text: '$(-\\infty; 9]$.' },
      { key: 'B', text: '$(-\\infty; 9)$.' },
      { key: 'C', text: '$(1; 9]$.' },
      { key: 'D', text: '$(1; 9)$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ta có $\\log_2(x - 1) \\le 3 \\Leftrightarrow 0 < x - 1 \\le 2^3 \\Leftrightarrow 1 < x \\le 9$.\n' +
      'Vậy tập nghiệm của bất phương trình là $(1; 9]$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Doanh thu bán hàng trong $20$ ngày được lựa chọn ngẫu nhiên của một cửa hàng được ghi lại ở bảng sau (đơn vị: triệu đồng)\n' +
      'Khoảng biến thiên của mẫu số liệu trên là giá trị nào trong các giá trị sau?',
    diagramType: 'DE22_TABLE_P1_Q6',
    options: [
      { key: 'A', text: '$7$.' },
      { key: 'B', text: '$6$.' },
      { key: 'C', text: '$15$.' },
      { key: 'D', text: '$10$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Nhóm đầu tiên là $[5; 7)$ và nhóm cuối cùng là $[13; 15)$ đều có tần số dương.\n' +
      'Khoảng biến thiên của mẫu số liệu ghép nhóm trên là $R = 15 - 5 = 10$.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Biết bất phương trình theo $x$ là: $(2a - b)x + 3a - 2b < 0$ có tập nghiệm là $(-\\infty; -3)$. Khi đó, tập nghiệm của bất phương trình $(4a - b)x + a - 2b < 0$ là',
    options: [
      { key: 'A', text: '$(-\\infty; 3)$.' },
      { key: 'B', text: '$(-\\infty; 4)$.' },
      { key: 'C', text: '$(-\\infty; 5)$.' },
      { key: 'D', text: '$(5; +\\infty)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Từ $(2a - b)x < -3a + 2b$ có tập nghiệm $(-\\infty; -3)$ suy ra $2a - b > 0$ và $\\dfrac{-3a + 2b}{2a - b} = -3$.\n' +
      'Giải phương trình: $-3a + 2b = -6a + 3b \\Rightarrow b = 3a$.\n' +
      'Thay vào $2a - b > 0 \\Rightarrow -a > 0 \\Rightarrow a < 0$.\n' +
      'Thay $b = 3a$ vào bất phương trình $(4a - b)x + a - 2b < 0 \\Leftrightarrow ax - 5a < 0 \\Leftrightarrow ax < 5a$.\n' +
      'Vì $a < 0$, chia hai vế cho $a$ đổi chiều bất đẳng thức: $x > 5$. Vậy tập nghiệm là $(5; +\\infty)$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Giá trị lớn nhất của hàm số $y = x^3 - 3x$ trên đoạn $[0; 3]$ bằng',
    options: [
      { key: 'A', text: '$0$.' },
      { key: 'B', text: '$2$.' },
      { key: 'C', text: '$18$.' },
      { key: 'D', text: '$-2$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ta có $y\' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in [0; 3]$ hoặc $x = -1 \\notin [0; 3]$.\n' +
      'Tính giá trị: $y(0) = 0$; $y(1) = -2$; $y(3) = 27 - 9 = 18$.\n' +
      'Vậy giá trị lớn nhất của hàm số trên đoạn $[0; 3]$ bằng $18$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $f(x) = 2^x$. Biết $f(a)f(-2b) = 128$, $f(a + b) = \\dfrac{1}{4}$, trong đó $a, b$ là các số nguyên. Giá trị của $a^2 + b^2$ bằng',
    options: [
      { key: 'A', text: '$8$.' },
      { key: 'B', text: '$10$.' },
      { key: 'C', text: '$13$.' },
      { key: 'D', text: '$17$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Từ $f(a)f(-2b) = 128 \\Rightarrow 2^a \\cdot 2^{-2b} = 2^7 \\Rightarrow a - 2b = 7$.\n' +
      'Từ $f(a + b) = \\dfrac{1}{4} \\Rightarrow 2^{a+b} = 2^{-2} \\Rightarrow a + b = -2$.\n' +
      'Giải hệ $\\begin{cases} a - 2b = 7 \\\\ a + b = -2 \\end{cases}$ được $a = 1, b = -3$.\n' +
      'Suy ra $a^2 + b^2 = 1^2 + (-3)^2 = 10$.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Biết hệ số của $x^2$ trong khai triển của $(a - \\sqrt{x})^7, x \\ge 0$ bằng $280$. Khi đó $a$ bằng',
    options: [
      { key: 'A', text: '$2$.' },
      { key: 'B', text: '$-2$.' },
      { key: 'C', text: '$1$.' },
      { key: 'D', text: '$-1$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Số hạng tổng quát trong khai triển $(a - \\sqrt{x})^7$ là $T_{k+1} = C_7^k a^{7-k}(-1)^k x^{\\frac{k}{2}}$ ($k \\in \\{0; 1; \\ldots; 7\\}$).\n' +
      'Số hạng chứa $x^2$ ứng với $\\dfrac{k}{2} = 2 \\Rightarrow k = 4$.\n' +
      'Hệ số của $x^2$ là $C_7^4 a^3 (-1)^4 = 35a^3$.\n' +
      'Theo giả thiết $35a^3 = 280 \\Rightarrow a^3 = 8 \\Rightarrow a = 2$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Công trình chuyển nước Nam – Bắc đã góp phần giải quyết tình trạng thiếu nước ở một số khu vực phía Bắc Trung Quốc, trong đó một phần nước được dẫn vào một hồ chứa. Biết rằng khi mực nước của hồ ở độ cao $148,5\\text{ m}$ so với mực nước biển thì diện tích mặt nước tương ứng là $140\\text{ km}^2$; khi mực nước ở độ cao $157,5\\text{ m}$ thì diện tích mặt nước tương ứng là $180\\text{ km}^2$. Coi phần hồ chứa nằm giữa hai mực nước này có dạng một khối chóp cụt. Khi mực nước của hồ tăng từ $148,5\\text{ m}$ lên $157,5\\text{ m}$, lượng nước tăng thêm xấp xỉ bằng (Cho $\\sqrt{7} \\approx 2,65$.)',
    options: [
      { key: 'A', text: '$1,0 \\times 10^9\\text{ m}^3$.' },
      { key: 'B', text: '$1,2 \\times 10^9\\text{ m}^3$.' },
      { key: 'C', text: '$1,4 \\times 10^9\\text{ m}^3$.' },
      { key: 'D', text: '$1,6 \\times 10^9\\text{ m}^3$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Chiều cao khối chóp cụt là $h = 157,5 - 148,5 = 9\\text{ m}$.\n' +
      'Diện tích hai đáy: $S = 140\\text{ km}^2 = 140 \\times 10^6\\text{ m}^2$, $S\' = 180\\text{ km}^2 = 180 \\times 10^6\\text{ m}^2$.\n' +
      'Lượng nước tăng thêm là:\n' +
      '$V = \\dfrac{1}{3}h(S + S\' + \\sqrt{SS\'}) = 3(140 + 180 + \\sqrt{140 \\cdot 180}) \\times 10^6 = (960 + 180\\sqrt{7}) \\times 10^6 \\approx (960 + 180 \\cdot 2,65) \\times 10^6 = 1,437 \\times 10^9 \\approx 1,4 \\times 10^9\\text{ m}^3$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Biết hàm số $f(x) = a\\ln x + \\dfrac{b}{x}$ đạt giá trị lớn nhất bằng $-2$ tại $x = 1$. Khi đó $f\'(2)$ bằng',
    options: [
      { key: 'A', text: '$-1$.' },
      { key: 'B', text: '$-\\dfrac{1}{2}$.' },
      { key: 'C', text: '$\\dfrac{1}{2}$.' },
      { key: 'D', text: '$1$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Tập xác định $(0; +\\infty)$. Đạo hàm $f\'(x) = \\dfrac{a}{x} - \\dfrac{b}{x^2}$.\n' +
      'Vì hàm số đạt giá trị lớn nhất bằng $-2$ tại $x = 1$ nên $f(1) = -2$ và $f\'(1) = 0$.\n' +
      'Từ $f(1) = b = -2$ và $f\'(1) = a - b = 0 \\Rightarrow a = b = -2$.\n' +
      'Do đó $f\'(x) = -\\dfrac{2}{x} + \\dfrac{2}{x^2} \\Rightarrow f\'(2) = -1 + \\dfrac{1}{2} = -\\dfrac{1}{2}$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong không gian với hệ trục $Oxyz$ (đơn vị trên mỗi trục là $1\\text{ m}$), một flycam bay với vận tốc có độ lớn và hướng không đổi. Tại thời điểm $t = 0$, flycam ở vị trí $A(1; 2; 3)$ và sau $10$ phút nó ở vị trí $B(21; 32; 33)$.',
    statements: [
      {
        key: 'a',
        text: 'Flycam không bay qua vị trí $D(5; 8; 9)$.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Vectơ vận tốc của flycam có tọa độ là $\\vec{v} = (20; 30; 30)$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Độ lớn của vận tốc flycam là $\\sqrt{22}$ (m/phút).',
        correct: true,
      },
      {
        key: 'd',
        text: 'Sau $15$ phút vị trí flycam là $C(31; 47; 48)$.',
        correct: true,
      },
    ],
    explanation:
      'Ta có $\\overrightarrow{AB} = (20; 30; 30)$ đi trong $10$ phút, nên vectơ vận tốc là $\\vec{v} = \\dfrac{\\overrightarrow{AB}}{10} = (2; 3; 3)$ (m/phút).\n' +
      'a) Sai: $\\overrightarrow{AD} = (4; 6; 6) = 2\\vec{v}$, suy ra tại thời điểm $t = 2$ phút flycam bay qua vị trí $D(5; 8; 9)$.\n' +
      'b) Sai: Vectơ vận tốc của flycam là $\\vec{v} = (2; 3; 3)$, không phải $(20; 30; 30)$.\n' +
      'c) Đúng: Độ lớn vận tốc là $|\\vec{v}| = \\sqrt{2^2 + 3^2 + 3^2} = \\sqrt{22}$ (m/phút).\n' +
      'd) Đúng: Sau $15$ phút, $\\overrightarrow{AC} = 15\\vec{v} = (30; 45; 45) \\Rightarrow C(1 + 30; 2 + 45; 3 + 45) = (31; 47; 48)$.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Thống kê thời gian (đơn vị: phút) tập thể dục buổi sáng mỗi ngày trong tháng $9$ năm $2024$ của An cho kết quả như sau:',
    diagramType: 'DE22_TABLE_P2_Q2',
    statements: [
      {
        key: 'a',
        text: 'Số trung bình cộng của mẫu số liệu ghép nhóm trên là $\\dfrac{83}{3}$',
        correct: true,
      },
      {
        key: 'b',
        text: 'Phương sai của mẫu số liệu là $36,14$ (kết quả được làm tròn đến hàng phần trăm).',
        correct: false,
      },
      {
        key: 'c',
        text: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm này là $9,375$',
        correct: true,
      },
      {
        key: 'd',
        text: 'Để đánh giá hiệu quả tập luyện, An chọn ngẫu nhiên $3$ ngày trong tháng từ bảng số liệu trên để lập báo cáo. Xác suất để trong $3$ ngày được chọn có ít nhất $2$ ngày An tập luyện từ $25$ phút trở lên là $\\dfrac{160}{203}$',
        correct: false,
      },
    ],
    explanation:
      'Cỡ mẫu $n = 5 + 4 + 10 + 7 + 4 = 30$. Giá trị đại diện các nhóm là $17,5; 22,5; 27,5; 32,5; 37,5$.\n' +
      'a) Đúng: $\\bar{x} = \\dfrac{17,5\\cdot 5 + 22,5\\cdot 4 + 27,5\\cdot 10 + 32,5\\cdot 7 + 37,5\\cdot 4}{30} = \\dfrac{830}{30} = \\dfrac{83}{3}$.\n' +
      'b) Sai: Phương sai $s^2 = \\dfrac{1}{30}(17,5^2\\cdot 5 + 22,5^2\\cdot 4 + 27,5^2\\cdot 10 + 32,5^2\\cdot 7 + 37,5^2\\cdot 4) - \\left(\\dfrac{83}{3}\\right)^2 = \\dfrac{1409}{36} \\approx 39,14 \\ne 36,14$.\n' +
      'c) Đúng: $Q_1 = 20 + \\dfrac{\\frac{30}{4} - 5}{4}\\cdot 5 = \\dfrac{185}{8}$; $Q_3 = 30 + \\dfrac{\\frac{90}{4} - 19}{7}\\cdot 5 = \\dfrac{65}{2}$. Suy ra $\\Delta Q = Q_3 - Q_1 = \\dfrac{65}{2} - \\dfrac{185}{8} = \\dfrac{75}{8} = 9,375$.\n' +
      'd) Sai: Có $10 + 7 + 4 = 21$ ngày tập $\\ge 25$ phút và $9$ ngày tập $< 25$ phút. Số cách chọn $3$ ngày là $C_{30}^3 = 4060$. Số cách chọn có ít nhất $2$ ngày tập $\\ge 25$ phút là $C_{21}^2 C_9^1 + C_{21}^3 = 1890 + 1330 = 3220$. Xác suất là $\\dfrac{3220}{4060} = \\dfrac{161}{203} \\ne \\dfrac{160}{203}$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Biết rằng hình cầu bán kính $r$ có diện tích mặt cầu bằng $4\\pi r^2$ và thể tích bằng $\\dfrac{4}{3}\\pi r^3$.\n' +
      'Một đồ chơi được tạo từ một nửa khối cầu bán kính $3r\\text{ cm}$ bằng cách khoét một phần hình trụ có bán kính đáy $r\\text{ cm}$ và chiều cao $h\\text{ cm}$, với $0 < h < 3r$, như hình vẽ.\n' +
      'Tổng chi phí phủ một lớp màng bảo vệ lên toàn bộ bề mặt của đồ chơi là $C$ đô la. Chi phí phủ mỗi $\\text{cm}^2$ đối với các mặt phẳng là $k$ đô la và đối với các mặt cong là $2k$ đô la, trong đó $k > 0$. Gọi $V$ là thể tích của đồ chơi. Khi đó:',
    diagramType: 'DE22_HEMISPHERE_P2_Q3',
    statements: [
      {
        key: 'a',
        text: 'Tổng chi phí phủ bề mặt của đồ chơi được biểu diễn bởi $C = 45\\pi k r^2 + 4\\pi k r h$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Thể tích của đồ chơi được biểu diễn bởi $V = \\dfrac{117}{4}\\pi r^3 - \\dfrac{Cr}{4k}$.',
        correct: true,
      },
      {
        key: 'c',
        text: "Nếu $V'(r) = 0$ thì $r = \\sqrt{\\dfrac{C}{351\\pi k}}$ và khi đó $\\dfrac{h}{r} = \\dfrac{153}{2}$.",
        correct: true,
      },
      {
        key: 'd',
        text: 'Giá trị của $r$ ở ý c) thỏa mãn điều kiện $h < 3r$, nên có thể xảy ra đối với đồ chơi đã cho.',
        correct: false,
      },
    ],
    explanation:
      'a) Đúng: Các mặt phẳng gồm hình vành khăn ở mặt trên $\\pi(3r)^2 - \\pi r^2$ cộng đáy tròn hình trụ $\\pi r^2$, tổng diện tích mặt phẳng là $\\pi(3r)^2 = 9\\pi r^2$. Các mặt cong gồm nửa mặt cầu $2\\pi(3r)^2 = 18\\pi r^2$ và mặt xung quanh hình trụ $2\\pi rh$.\n' +
      'Do đó $C = 9\\pi r^2 \\cdot k + (18\\pi r^2 + 2\\pi rh) \\cdot 2k = 45\\pi k r^2 + 4\\pi k rh$.\n' +
      'b) Đúng: Từ câu a) rút ra $h = \\dfrac{C - 45\\pi k r^2}{4\\pi k r}$. Thay vào thể tích đồ chơi:\n' +
      '$V = \\dfrac{2}{3}\\pi(3r)^3 - \\pi r^2 h = 18\\pi r^3 - \\dfrac{r(C - 45\\pi k r^2)}{4k} = \\dfrac{117}{4}\\pi r^3 - \\dfrac{Cr}{4k}$.\n' +
      'c) Đúng: $V\'(r) = \\dfrac{351}{4}\\pi r^2 - \\dfrac{C}{4k} = 0 \\Leftrightarrow r^2 = \\dfrac{C}{351\\pi k} \\Leftrightarrow r = \\sqrt{\\dfrac{C}{351\\pi k}}$. Khi đó $\\dfrac{h}{r} = \\dfrac{C}{4\\pi k r^2} - \\dfrac{45}{4} = \\dfrac{351}{4} - \\dfrac{45}{4} = \\dfrac{153}{2}$.\n' +
      'd) Sai: Vì $\\dfrac{h}{r} = \\dfrac{153}{2} > 3 \\Rightarrow h > 3r$, trái với điều kiện $h < 3r$ của đồ chơi.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Cho hàm bậc bốn $f(x)$ có hệ số của số hạng bậc cao nhất bằng $1$. Đặt $g(x) = f(x) - f(1)$. Biết hàm số $|g(x)|$ chỉ không có đạo hàm tại $x = 3$.',
    statements: [
      {
        key: 'a',
        text: 'Hàm số $|g(x)|$ đạt cực đại tại $x = \\dfrac{5}{2}$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Phương trình $g(x) = 0$ có $2$ nghiệm.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Hàm số $f(x)$ nghịch biến khi $x \\le \\dfrac{5}{2}$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Giá trị cực tiểu của hàm số $g(x)$ bằng $-\\dfrac{27}{16}$.',
        correct: true,
      },
    ],
    explanation:
      'Hàm $g(x) = f(x) - f(1)$ là đa thức bậc bốn hệ số cao nhất bằng $1$ và có $g(1) = 0$.\n' +
      'Để $|g(x)|$ chỉ không có đạo hàm tại duy nhất $x = 3$, nghiệm $x = 3$ phải là nghiệm đơn của $g(x) = 0$ và nghiệm $x = 1$ phải là nghiệm bội ba (vì $g(x)$ bậc 4). Do đó $g(x) = (x - 1)^3(x - 3)$.\n' +
      'Đạo hàm $g\'(x) = 3(x - 1)^2(x - 3) + (x - 1)^3 = 2(x - 1)^2(2x - 5)$.\n' +
      'Suy ra $g\'(x) \\le 0$ khi $x \\le \\dfrac{5}{2}$ và $g\'(x) > 0$ khi $x > \\dfrac{5}{2}$, đồng thời $g(x) < 0$ trên $(1; 3)$.\n' +
      'a) Đúng: Trên $(1; 3)$, $g(x) < 0$ đạt cực tiểu tại $x = \\dfrac{5}{2}$, nên $|g(x)| = -g(x)$ đạt cực đại tại $x = \\dfrac{5}{2}$.\n' +
      'b) Đúng: Phương trình $g(x) = (x - 1)^3(x - 3) = 0$ có đúng $2$ nghiệm là $x = 1$ và $x = 3$.\n' +
      'c) Đúng: Vì $f\'(x) = g\'(x)$ nên $f(x)$ cũng nghịch biến khi $x \\le \\dfrac{5}{2}$.\n' +
      'd) Đúng: Giá trị cực tiểu của $g(x)$ là $g\\left(\\dfrac{5}{2}\\right) = \\left(\\dfrac{3}{2}\\right)^3 \\left(-\\dfrac{1}{2}\\right) = -\\dfrac{27}{16}$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Như hình vẽ, trong không gian tọa độ, với gốc tọa độ $O$, điểm $B$ nằm trên mặt phẳng $Oxy$, điểm $C$ nằm trên trục $Oy$, có tứ diện đều $AOBC$ có độ dài một cạnh bằng $6$. Gọi tọa độ điểm $A$ là $(a, b, c)$. Khi đó, với ba số thực $a, b, c$, giá trị của $a^2 - b^2 + c^2$ là bao nhiêu?',
    diagramType: 'DE22_TETRAHEDRON_P3_Q1',
    correctAnswer: '18',
    explanation:
      'Gọi $H$ là hình chiếu vuông góc của $A$ xuống mặt phẳng $(OBC)$ (chính là mặt phẳng $Oxy$). Vì $AOBC$ là tứ diện đều cạnh $6$ nên $H$ là trọng tâm tam giác đều $OBC$ cạnh $6$.\n' +
      'Gọi $M$ là trung điểm $OC$, ta có $OM = 3$, $MH = \\dfrac{1}{3} \\cdot \\dfrac{6\\sqrt{3}}{2} = \\sqrt{3}$ và $BH = \\dfrac{2}{3} \\cdot 3\\sqrt{3} = 2\\sqrt{3}$.\n' +
      'Chiều cao tứ diện đều: $AH = \\sqrt{AB^2 - BH^2} = \\sqrt{36 - 12} = 2\\sqrt{6}$.\n' +
      'Từ hình vẽ suy ra tọa độ $A(\\sqrt{3}; 3; 2\\sqrt{6})$.\n' +
      'Vậy $a^2 - b^2 + c^2 = (\\sqrt{3})^2 - 3^2 + (2\\sqrt{6})^2 = 3 - 9 + 24 = 18$.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Một nhà xuất bản muốn tuyển thử một biên tập viên để sửa lỗi trong các cuốn sách. Người này được giao một văn bản có $100$ lỗi chính tả được cố ý cài vào.\n' +
      'Với mỗi lỗi tìm được, biên tập viên được cộng $6$ điểm; với mỗi lỗi không tìm được, bị trừ $2$ điểm.\n' +
      'Điểm hiệu đính được tính bằng cách lấy tổng số điểm nhân với số lỗi không tìm được rồi chia cho số lỗi tìm được.\n' +
      'Hỏi biên tập viên cần tìm được bao nhiêu lỗi để điểm hiệu đính đạt lớn nhất?',
    correctAnswer: '50',
    explanation:
      'Gọi $x$ là số lỗi biên tập viên tìm được ($1 \\le x \\le 100, x \\in \\mathbb{N}^*$). Số lỗi không tìm được là $100 - x$.\n' +
      'Tổng số điểm nhận được là $6x - 2(100 - x) = 8x - 200$.\n' +
      'Điểm hiệu đính là $y(x) = \\dfrac{(8x - 200)(100 - x)}{x} = 1000 - \\left(8x + \\dfrac{20000}{x}\\right)$.\n' +
      'Áp dụng bất đẳng thức Cô-si cho hai số dương $8x$ và $\\dfrac{20000}{x}$:\n' +
      '$8x + \\dfrac{20000}{x} \\ge 2\\sqrt{8x \\cdot \\dfrac{20000}{x}} = 800 \\Rightarrow y(x) \\le 1000 - 800 = 200$.\n' +
      'Dấu bằng xảy ra khi $8x = \\dfrac{20000}{x} \\Leftrightarrow x^2 = 2500 \\Leftrightarrow x = 50$.\n' +
      'Vậy biên tập viên cần tìm được đúng $50$ lỗi.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Nhà toán học người Ý Fibonacci (1175–1250), lấy số lượng sinh sản của thỏ làm ví dụ, đã đưa vào dãy số: $1, 1, 2, 3, 5, 8, \\ldots$. Dãy số này kể từ số hạng thứ ba, mỗi số hạng đều bằng tổng của hai số hạng đứng ngay trước nó, tức là $a_{n+2} = a_{n+1} + a_n$ ($n \\in \\mathbb{N}^*$). Vì vậy dãy số này được gọi là dãy Fibonacci, còn gọi là "dãy thỏ". Công thức tổng quát của nó là $a_n = \\dfrac{1}{\\sqrt{5}}\\left[\\left(\\dfrac{1+\\sqrt{5}}{2}\\right)^n - \\left(\\dfrac{1-\\sqrt{5}}{2}\\right)^n\\right]$. Giả sử $n$ là nghiệm nguyên dương của bất phương trình $\\log_2\\left[(1+\\sqrt{5})^n - (1-\\sqrt{5})^n\\right] > n + 5$, khi đó giá trị nhỏ nhất của $n$ là ______.',
    correctAnswer: '8',
    explanation:
      'Bất phương trình tương đương với $\\log_2\\dfrac{(1+\\sqrt{5})^n - (1-\\sqrt{5})^n}{2^n} > 5 \\Leftrightarrow \\left(\\dfrac{1+\\sqrt{5}}{2}\\right)^n - \\left(\\dfrac{1-\\sqrt{5}}{2}\\right)^n > 2^5$.\n' +
      'Chia hai vế cho $\\sqrt{5}$: $a_n > \\dfrac{32}{\\sqrt{5}} \\Leftrightarrow a_n^2 > \\dfrac{1024}{5} = 204,8$ (do $a_n > 0$).\n' +
      'Tính các số hạng dãy Fibonacci: $a_1=1, a_2=1, a_3=2, a_4=3, a_5=5, a_6=8, a_7=13, a_8=21$.\n' +
      'Vì $a_7^2 = 169 < 204,8$ và $a_8^2 = 441 > 204,8$ nên giá trị nguyên dương nhỏ nhất của $n$ là $8$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Một phần đường chạy của tàu lượn siêu tốc khi gắn hệ trục tọa độ $Oxy$ được mô phỏng như hình vẽ dưới đây. Biết đường chạy của nó có dạng đồ thị hàm số bậc ba $f(x) = ax^3 + bx^2 + cx + d$ với $0 \\le x \\le 80$, tàu lượn xuất phát từ điểm $A$ đồng thời đi qua các điểm $B, C, D$. Đơn vị trên mỗi trục là mét. Gọi $h$ là độ cao lớn nhất mà tàu lượn siêu tốc đạt được so với mặt đất (xem trục $Ox$ là mặt đất). Vận tốc của tàu lượn phụ thuộc vào vị trí của nó và cho bởi công thức: $v(x) = \\sqrt{2g \\cdot (h - f(x))}\\text{ (m/s)}$ với $g = 9,8\\text{ m/s}^2$. Tính vận tốc cực đại của tàu lượn khi nó xuống dốc (làm tròn kết quả đến hàng phần mười).',
    diagramType: 'DE22_ROLLERCOASTER_P3_Q4',
    correctAnswer: '31,6',
    explanation:
      'Từ đồ thị, $f(x)$ đi qua $A(0; 20), B(30; 50), C(50; 20), D(80; 20)$.\n' +
      'Suy ra $d = 20$ và giải hệ tìm $a, b, c$ ta được $a = \\dfrac{1}{1000}$, $b = -\\dfrac{13}{100}$, $c = 4$.\n' +
      'Vậy $f(x) = \\dfrac{1}{1000}x^3 - \\dfrac{13}{100}x^2 + 4x + 20$.\n' +
      'Đạo hàm $f\'(x) = \\dfrac{3}{1000}x^2 - \\dfrac{13}{50}x + 4 = 0 \\Leftrightarrow x = 20$ hoặc $x = \\dfrac{200}{3}$.\n' +
      'Chiều cao lớn nhất là $h = f(20) = 56\\text{ (m)}$. Trên đoạn xuống dốc $\\left[20; \\dfrac{200}{3}\\right]$, $f(x)$ đạt giá trị nhỏ nhất tại chân dốc $x = \\dfrac{200}{3}$ với $f\\left(\\dfrac{200}{3}\\right) = \\dfrac{140}{27}\\text{ (m)}$.\n' +
      'Do đó vận tốc cực đại khi xuống dốc là $v_{\\max} = \\sqrt{2 \\cdot 9,8 \\cdot \\left(56 - \\dfrac{140}{27}\\right)} \\approx 31,6\\text{ (m/s)}$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Đa diện đối ngẫu là đa diện được tạo thành bằng cách lấy tâm của mỗi mặt của một đa diện làm các đỉnh rồi nối các đỉnh đó lại với nhau. Như hình vẽ, đa diện được tạo thành bằng cách lấy tâm các mặt của một hình lập phương làm các đỉnh là một hình bát diện đều.\n' +
      'Dùng toàn bộ $14$ màu khác nhau để tô các mặt của hình lập phương và hình bát diện đều đối ngẫu với nó. Hỏi có bao nhiêu cách tô màu?\n' +
      '(Biết rằng mỗi mặt chỉ được tô một màu và các cách tô có thể đưa về trùng nhau bằng phép quay được xem là cùng một cách.)',
    diagramType: 'DE22_DUAL_POLY_P3_Q5',
    correctAnswer: '91.11!',
    explanation:
      'Hình lập phương có $6$ mặt và hình bát diện đều có $8$ mặt (tổng $14$ mặt).\n' +
      '• Chọn $6$ màu từ $14$ màu để tô hình lập phương: $C_{14}^6$ cách.\n' +
      '• Số cách tô $6$ mặt của hình lập phương bằng $6$ màu khác nhau (xét các phép quay, tức nhóm quay lập phương bậc $24$): cố định $1$ màu làm mặt đáy, có $5$ cách chọn màu mặt đối diện, và $(4 - 1)! = 3!$ cách xếp vòng quanh $4$ mặt bên $\\Rightarrow 5 \\cdot 3! = 30$ cách.\n' +
      '• Khi hình lập phương đã cố định vị trí, $8$ mặt của hình bát diện đều phân biệt hoàn toàn, nên có $8!$ cách tô $8$ màu còn lại.\n' +
      'Tổng số cách tô màu là: $C_{14}^6 \\cdot 5 \\cdot 3! \\cdot 8! = \\dfrac{14!}{24} = 91 \\cdot 11! = 3\\,632\\,428\\,800$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Có hai người chơi $A$ và $B$. Ban đầu, $A$ có $2$ đồng, $B$ có $3$ đồng. Trong mỗi ván chơi, xác suất $A$ thắng là $\\dfrac{2}{3}$, còn xác suất $B$ thắng là $\\dfrac{1}{3}$. Sau mỗi ván, người thua trả cho người thắng $1$ đồng. Nếu số tiền của một trong hai người bằng $0$ thì trò chơi kết thúc.\n' +
      'Tính xác suất để $B$ thua hết tiền.',
    diagramType: 'DE22_MARKOV_P3_Q6',
    correctAnswer: '24/31',
    explanation:
      'Gọi $x_n$ là xác suất để $B$ cuối cùng thua hết tiền khi đang có $n$ đồng ($0 \\le n \\le 5$). Ta có $x_0 = 1$ và $x_5 = 0$.\n' +
      'Với $1 \\le n \\le 4$: $x_n = \\dfrac{1}{3}x_{n+1} + \\dfrac{2}{3}x_{n-1} \\Leftrightarrow x_{n+1} - x_n = 2(x_n - x_{n-1})$.\n' +
      'Đặt $d = x_1 - x_0$, suy ra $x_2 - x_1 = 2d$, $x_3 - x_2 = 4d$, $x_4 - x_3 = 8d$, $x_5 - x_4 = 16d$.\n' +
      'Cộng tất cả các hiệu: $x_5 - x_0 = 31d = 0 - 1 = -1 \\Rightarrow d = -\\dfrac{1}{31}$.\n' +
      'Ban đầu $B$ có $3$ đồng nên xác suất để $B$ thua hết tiền là:\n' +
      '$x_3 = x_0 + d + 2d + 4d = 1 + 7d = 1 - \\dfrac{7}{31} = \\dfrac{24}{31}$.',
  },
];
