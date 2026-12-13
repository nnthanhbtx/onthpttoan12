import { Question } from '../types';

export const QUESTIONS_DE28: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Hàm số $y = \\dfrac{ax + b}{cx + d}$ ($c \\ne 0, ad - bc \\ne 0$) có đồ thị dưới đây. Đường tiệm cận đứng của đồ thị hàm số là:',
    diagramType: 'DE28_GRAPH_P1_Q1',
    options: [
      { key: 'A', text: '$x = -1$.' },
      { key: 'B', text: '$x = 1$.' },
      { key: 'C', text: '$x = 2$.' },
      { key: 'D', text: '$y = -1$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Quan sát đồ thị hàm số, đường tiệm cận đứng là đường thẳng song song với trục tung đi qua điểm $(2; 0)$, tức là $x = 2$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian với hệ trục tọa độ $Oxyz$, cho véctơ $\\vec{u} = 2\\vec{i} - 3\\vec{j} + 4\\vec{k}$. Tọa độ của véctơ $\\vec{u}$ là:',
    options: [
      { key: 'A', text: '$(2; 3; 4)$.' },
      { key: 'B', text: '$(4; -3; 2)$.' },
      { key: 'C', text: '$(2; -3; 4)$.' },
      { key: 'D', text: '$(-3; 2; 4)$.' },
    ],
    correctAnswer: 'C',
    explanation: 'Tọa độ của véctơ $\\vec{u} = 2\\vec{i} - 3\\vec{j} + 4\\vec{k}$ là $(2; -3; 4)$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Nếu $P$ là một điểm chuyển động trên mặt $A_1B_1C_1D_1$ của hình lập phương $ABCD.A_1B_1C_1D_1$, thì kết luận nào sau đây không thể xảy ra?',
    options: [
      { key: 'A', text: '$AP \\parallel BC_1$.' },
      { key: 'B', text: '$AP \\parallel BC$.' },
      { key: 'C', text: '$AP \\perp BC$.' },
      { key: 'D', text: '$AP \\perp A_1C$.' },
    ],
    correctAnswer: 'B',
    explanation:
      '• A có thể xảy ra khi $P \\equiv D_1$ (tứ giác $ABC_1D_1$ là hình bình hành nên $AD_1 \\parallel BC_1$).\n' +
      '• B không thể xảy ra: nếu $AP \\parallel BC$ thì bốn điểm $A, P, B, C$ đồng phẳng, vô lý vì $P \\in (A_1B_1C_1D_1)$ song song với $(ABCD)$.\n' +
      '• C có thể xảy ra khi $P \\equiv A_1$ (khi đó $AA_1 \\perp (ABCD) \\Rightarrow AA_1 \\perp BC$).\n' +
      '• D có thể xảy ra khi $P \\equiv B_1$ (khi đó $AB_1 \\perp A_1B$ và $AB_1 \\perp BC \\Rightarrow AB_1 \\perp (A_1BC) \\Rightarrow AB_1 \\perp A_1C$).',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Có $3$ học sinh nam và $3$ học sinh nữ xếp thành một hàng dọc để tham gia cuộc hành quân dã ngoại. Yêu cầu vị trí đầu hàng và cuối hàng phải là học sinh nam, thì có ___ cách xếp khác nhau.',
    options: [
      { key: 'A', text: '$36$.' },
      { key: 'B', text: '$108$.' },
      { key: 'C', text: '$120$.' },
      { key: 'D', text: '$144$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Chọn học sinh nam đứng đầu hàng có $3$ cách, chọn học sinh nam đứng cuối hàng có $2$ cách, xếp $4$ học sinh còn lại vào $4$ vị trí ở giữa có $4! = 24$ cách.\n' +
      'Tổng số cách xếp là $3 \\cdot 2 \\cdot 24 = 144$ cách.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Nếu đồ thị của hàm số $f(x) = \\dfrac{xe^{ax}}{e^x - 1}$ ($x \\ne 0$) đối xứng qua trục $Oy$, thì $a =$',
    options: [
      { key: 'A', text: '$-\\dfrac{1}{2}$.' },
      { key: 'B', text: '$\\dfrac{1}{2}$.' },
      { key: 'C', text: '$-2$.' },
      { key: 'D', text: '$2$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Đồ thị hàm số đối xứng qua trục $Oy$ nên $f(x)$ là hàm số chẵn: $f(-x) = f(x)$ với mọi $x \\ne 0$.\n' +
      'Ta có $f(-x) = \\dfrac{-xe^{-ax}}{e^{-x} - 1} = \\dfrac{xe^{(1 - a)x}}{e^x - 1}$.\n' +
      'Để $f(-x) = f(x)$ với mọi $x \\ne 0$ thì $e^{(1 - a)x} = e^{ax} \\Leftrightarrow 1 - a = a \\Leftrightarrow a = \\dfrac{1}{2}$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ liên tục và có bảng biến thiên trên đoạn $[-1; 3]$ như hình vẽ bên. Khẳng định nào đúng?',
    diagramType: 'DE28_BBT_P1_Q6',
    options: [
      { key: 'A', text: '$\\min_{[-1; 3]} f(x) = -1$.' },
      { key: 'B', text: '$\\min_{[-1; 3]} f(x) = 1$.' },
      { key: 'C', text: '$\\max_{[-1; 3]} f(x) = 5$.' },
      { key: 'D', text: '$\\max_{[-1; 3]} f(x) = 4$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Từ bảng biến thiên trên đoạn $[-1; 3]$, giá trị nhỏ nhất của hàm số là $0$ (tại $x = -1$) và giá trị lớn nhất của hàm số là $5$ (tại $x = 0$).',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Đồ thị của hàm số nào dưới đây có dạng đường cong như hình bên?',
    diagramType: 'DE28_GRAPH_P1_Q7',
    options: [
      { key: 'A', text: '$y = x^3 - 3x^2 - 1$.' },
      { key: 'B', text: '$y = \\dfrac{x^2 - 3x + 1}{x - 1}$.' },
      { key: 'C', text: '$y = -x^3 + 3x^2 - 1$.' },
      { key: 'D', text: '$y = \\dfrac{x + 1}{x - 1}$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Đường cong là đồ thị hàm số bậc ba (loại B, D) và nhánh phải đi xuống khi $x \\to +\\infty$ nên hệ số $a < 0$.\n' +
      'Vậy hàm số cần tìm là $y = -x^3 + 3x^2 - 1$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số bậc ba $y = f(x)$ có bảng biến thiên như sau:\nĐiểm cực tiểu của đồ thị hàm số là:',
    diagramType: 'DE28_BBT_P1_Q8',
    options: [
      { key: 'A', text: '$(-1; 0)$.' },
      { key: 'B', text: '$(1; 0)$.' },
      { key: 'C', text: '$(-1; 4)$.' },
      { key: 'D', text: '$(1; 4)$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dựa vào bảng biến thiên, $f\'(x)$ đổi dấu từ âm sang dương qua $x = 1$ và $f(1) = 0$. Vậy điểm cực tiểu của đồ thị hàm số là $(1; 0)$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hình chóp $S.ABCD$ có $SA \\perp (ABCD)$, đáy $ABCD$ là hình chữ nhật. Biết $AD = 2a$, $SA = a$. Khoảng cách từ $A$ đến $(SCD)$ bằng',
    options: [
      { key: 'A', text: '$\\dfrac{3a\\sqrt{2}}{2}$.' },
      { key: 'B', text: '$\\dfrac{2a\\sqrt{5}}{5}$.' },
      { key: 'C', text: '$\\dfrac{3a\\sqrt{7}}{7}$.' },
      { key: 'D', text: '$\\dfrac{2a\\sqrt{3}}{3}$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kẻ $AK \\perp SD$ tại $K$. Vì $CD \\perp AD$ và $CD \\perp SA$ nên $CD \\perp (SAD) \\Rightarrow CD \\perp AK$, suy ra $AK \\perp (SCD)$, tức $d(A; (SCD)) = AK$.\n' +
      'Trong tam giác vuông $SAD$: $\\dfrac{1}{AK^2} = \\dfrac{1}{SA^2} + \\dfrac{1}{AD^2} = \\dfrac{1}{a^2} + \\dfrac{1}{4a^2} = \\dfrac{5}{4a^2} \\Rightarrow AK = \\dfrac{2a\\sqrt{5}}{5}$.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Tìm hiểu thời gian hoàn thành một bài tập (đơn vị: phút) của một nhóm học sinh thu được kết quả sau:\nThời gian trung bình (phút) để hoàn thành bài tập của các em học sinh là',
    diagramType: 'DE28_TABLE_P1_Q10',
    options: [
      { key: 'A', text: '$10,4$.' },
      { key: 'B', text: '$7$.' },
      { key: 'C', text: '$11,3$.' },
      { key: 'D', text: '$12,5$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Cỡ mẫu $n = 2 + 4 + 7 + 4 + 3 = 20$. Giá trị đại diện của các nhóm lần lượt là $2; 6; 10; 14; 18$.\n' +
      'Thời gian trung bình là $\\bar{x} = \\dfrac{2 \\cdot 2 + 4 \\cdot 6 + 7 \\cdot 10 + 4 \\cdot 14 + 3 \\cdot 18}{20} = \\dfrac{208}{20} = 10,4$ (phút).',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho $S_n$ là tổng $n$ số hạng đầu của cấp số nhân có các số hạng dương $a_n$. Nếu $a_5 + 3a_6 = 8$, $a_8 + 3a_9 = 64$ thì $S_3 =$',
    options: [
      { key: 'A', text: '$\\dfrac{1}{14}$.' },
      { key: 'B', text: '$\\dfrac{1}{4}$.' },
      { key: 'C', text: '$\\dfrac{1}{2}$.' },
      { key: 'D', text: '$2$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Gọi công bội là $q > 0$. Ta có $\\dfrac{a_8 + 3a_9}{a_5 + 3a_6} = q^3 = \\dfrac{64}{8} = 8 \\Rightarrow q = 2$.\n' +
      'Từ $a_5 + 3a_6 = a_1q^4 + 3a_1q^5 = 112a_1 = 8 \\Rightarrow a_1 = \\dfrac{1}{14}$.\n' +
      'Vậy $S_3 = \\dfrac{a_1(1 - q^3)}{1 - q} = \\dfrac{1}{14} \\cdot 7 = \\dfrac{1}{2}$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho $\\dfrac{\\cos\\theta + \\sin\\theta}{\\cos\\theta - \\sin\\theta} = \\tan 75^\\circ$, khi đó $\\sin\\theta =$',
    options: [
      { key: 'A', text: '$\\pm\\dfrac{\\sqrt{3}}{2}$.' },
      { key: 'B', text: '$\\dfrac{1}{2}$.' },
      { key: 'C', text: '$\\pm\\dfrac{1}{2}$.' },
      { key: 'D', text: '$\\dfrac{\\sqrt{2} + \\sqrt{6}}{4}$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Chia cả tử và mẫu cho $\\cos\\theta$ ta được $\\dfrac{1 + \\tan\\theta}{1 - \\tan\\theta} = \\tan 75^\\circ \\Leftrightarrow \\tan(45^\\circ + \\theta) = \\tan 75^\\circ$.\n' +
      'Suy ra $45^\\circ + \\theta = 75^\\circ + k180^\\circ \\Leftrightarrow \\theta = 30^\\circ + k180^\\circ$ ($k \\in \\mathbb{Z}$).\n' +
      'Do đó $\\sin\\theta = \\pm\\dfrac{1}{2}$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText: 'Cho hàm số $y = \\dfrac{1}{8}(x^3 - 3x^2 - 9x - 5)$ có đồ thị là $(C)$.',
    statements: [
      {
        key: 'a',
        text: 'Phương trình tiếp tuyến có hệ số góc nhỏ nhất của đồ thị $(C)$ đi qua điểm $A\\left(0; -\\dfrac{7}{3}\\right)$.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Trên đoạn $[4; 8]$ thì giá trị lớn nhất của hàm số đạt được tại $x = 4$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Tâm đối xứng của đồ thị hàm số có tọa độ là $(1; -2)$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Đồ thị hàm số có $2$ điểm cực trị.',
        correct: true,
      },
    ],
    explanation:
      'Ta có $y\' = \\dfrac{1}{8}(3x^2 - 6x - 9) = \\dfrac{3}{8}[(x - 1)^2 - 4] \\ge -\\dfrac{3}{2}$.\n' +
      '• a) Sai: Hệ số góc tiếp tuyến nhỏ nhất bằng $-\\dfrac{3}{2}$ tại $x_0 = 1 \\Rightarrow y_0 = -2$. Tiếp tuyến tại $(1; -2)$ là $y = -\\dfrac{3}{2}(x - 1) - 2 = -\\dfrac{3}{2}x - \\dfrac{1}{2}$, không đi qua $A\\left(0; -\\dfrac{7}{3}\\right)$.\n' +
      '• b) Sai: Vì $y\' > 0$ với mọi $x \\in [4; 8]$ nên hàm số đồng biến trên $[4; 8]$, do đó GTLN đạt tại $x = 8$ bằng $\\dfrac{243}{8}$.\n' +
      '• c) Đúng: $y\'\' = \\dfrac{1}{8}(6x - 6) = 0 \\Leftrightarrow x = 1 \\Rightarrow y = -2$, nên tâm đối xứng là $(1; -2)$.\n' +
      '• d) Đúng: Phương trình $y\' = 0$ có $2$ nghiệm phân biệt $x = -1$ và $x = 3$, nên đồ thị có $2$ điểm cực trị $A_1(-1; 0)$ và $B_1(3; -4)$.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText: 'Cho hàm số $f(x) = \\sqrt{x^2 + 1} + x$.',
    statements: [
      {
        key: 'a',
        text: '$\\ln(f(x))$ là hàm số lẻ.',
        correct: true,
      },
      {
        key: 'b',
        text: '$f(x)$ là hàm số đồng biến trên $\\mathbb{R}$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Đồ thị của hàm số $f(x)$ đối xứng qua điểm $(0; 1)$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Nếu $\\left(\\sqrt{x^2 + 9} + x\\right)\\left(\\sqrt{y^2 + 9} + y\\right) = 9$ thì $x^2 = y^2$.',
        correct: true,
      },
    ],
    explanation:
      '• a) Đúng: Với mọi $x \\in \\mathbb{R}$, ta có $f(x) = \\dfrac{1}{\\sqrt{x^2 + 1} - x} > 0$ và $f(x)f(-x) = (x^2 + 1) - x^2 = 1$. Suy ra $\\ln(f(-x)) = -\\ln(f(x))$, nên $\\ln(f(x))$ là hàm số lẻ.\n' +
      '• b) Đúng: $f\'(x) = \\dfrac{x}{\\sqrt{x^2 + 1}} + 1 = \\dfrac{x + \\sqrt{x^2 + 1}}{\\sqrt{x^2 + 1}} > 0$ với mọi $x \\in \\mathbb{R}$, nên $f(x)$ đồng biến trên $\\mathbb{R}$.\n' +
      '• c) Sai: $f(1) + f(-1) = (\\sqrt{2} + 1) + (\\sqrt{2} - 1) = 2\\sqrt{2} \\ne 2$, nên đồ thị không đối xứng qua $(0; 1)$.\n' +
      '• d) Đúng: Chia hai vế giả thiết cho $9$ ta được $f\\left(\\dfrac{x}{3}\\right) f\\left(\\dfrac{y}{3}\\right) = 1 \\Leftrightarrow f\\left(\\dfrac{x}{3}\\right) = \\dfrac{1}{f\\left(\\dfrac{y}{3}\\right)} = f\\left(-\\dfrac{y}{3}\\right)$. Vì $f$ đồng biến trên $\\mathbb{R}$ nên $\\dfrac{x}{3} = -\\dfrac{y}{3} \\Rightarrow x = -y \\Rightarrow x^2 = y^2$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong không gian $Oxyz$, cho bốn điểm $A(11; 11; 0)$, $B(-11; 11; 28)$, $C(11; -11; 28)$, $D(-11; -11; 0)$. Gọi $M$ là trung điểm của đoạn $AB$ và $N(-9; -11; 3)$. Với $0 < h < 28$, xét điểm $P_h(0; 0; h)$.',
    diagramType: 'DE28_OXYZ_P2_Q3',
    statements: [
      {
        key: 'a',
        text: 'Trung điểm của đoạn $AB$ là $M(0; 11; 14)$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Điểm $N$ thuộc đoạn $CD$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Độ dài đường gấp khúc $ABCD$ bằng $4\\sqrt{317} + 22\\sqrt{2}$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Có đúng một giá trị của $h \\in (0; 28)$ để tam giác $BP_hC$ vuông tại $P_h$, đó là $h = 28 - 11\\sqrt{2}$.',
        correct: true,
      },
    ],
    explanation:
      '• a) Đúng: $M = \\left(\\dfrac{11 + (-11)}{2}; \\dfrac{11 + 11}{2}; \\dfrac{0 + 28}{2}\\right) = (0; 11; 14)$.\n' +
      '• b) Sai: $\\overrightarrow{CN} = (-20; 0; -25)$ và $\\overrightarrow{CD} = (-22; 0; -28)$. Vì $\\dfrac{-20}{-22} = \\dfrac{10}{11} \\ne \\dfrac{25}{28} = \\dfrac{-25}{-28}$ nên $C, N, D$ không thẳng hàng, tức $N \\notin CD$.\n' +
      '• c) Đúng: $AB = \\sqrt{(-22)^2 + 28^2} = 2\\sqrt{317}$, $BC = \\sqrt{22^2 + (-22)^2} = 22\\sqrt{2}$, $CD = \\sqrt{(-22)^2 + (-28)^2} = 2\\sqrt{317}$. Suy ra $AB + BC + CD = 4\\sqrt{317} + 22\\sqrt{2}$.\n' +
      '• d) Đúng: $\\overrightarrow{P_hB} = (-11; 11; 28 - h)$ và $\\overrightarrow{P_hC} = (11; -11; 28 - h)$. Tam giác $BP_hC$ vuông tại $P_h \\Leftrightarrow \\overrightarrow{P_hB}\\cdot\\overrightarrow{P_hC} = -121 - 121 + (28 - h)^2 = 0 \\Leftrightarrow (28 - h)^2 = 242 \\Leftrightarrow h = 28 \\pm 11\\sqrt{2}$. Do $h \\in (0; 28)$ nên nhận duy nhất $h = 28 - 11\\sqrt{2}$.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Một bác tài xế thống kê lại độ dài quãng đường bác đã lái xe mỗi ngày trong một tháng ở bảng sau:',
    diagramType: 'DE28_TABLE_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Khoảng tứ phân vị của mẫu số liệu ghép nhóm bằng $79\\text{ km}$ (làm tròn đến hàng đơn vị).',
        correct: true,
      },
      {
        key: 'b',
        text: 'Số trung bình của mẫu số liệu ghép nhóm là $145\\text{ km}$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Độ lệch chuẩn của mẫu số liệu ghép nhóm gần bằng $56\\text{ km}$ (làm tròn đến hàng đơn vị).',
        correct: true,
      },
      {
        key: 'd',
        text: 'Chọn ngẫu nhiên $4$ ngày trong tháng đi. Xác suất để trong $4$ ngày được chọn có đủ cả $3$ mức độ dài quãng đường: dưới $150\\text{ km}$, từ $150\\text{ km}$ đến dưới $200\\text{ km}$ và từ $200\\text{ km}$ trở lên bằng $\\dfrac{81}{203}$.',
        correct: true,
      },
    ],
    explanation:
      'Cỡ mẫu $n = 5 + 10 + 9 + 4 + 2 = 30$.\n' +
      '• a) Đúng: $Q_1 = 100 + \\dfrac{7,5 - 5}{10}\\cdot 50 = 112,5$; $Q_3 = 150 + \\dfrac{22,5 - 15}{9}\\cdot 50 \\approx 191,67$. Suy ra $\\Delta_Q = Q_3 - Q_1 \\approx 79,17 \\approx 79\\text{ km}$.\n' +
      '• b) Sai: $\\bar{x} = \\dfrac{5\\cdot 75 + 10\\cdot 125 + 9\\cdot 175 + 4\\cdot 225 + 2\\cdot 275}{30} = \\dfrac{4650}{30} = 155\\text{ km} \\ne 145\\text{ km}$.\n' +
      '• c) Đúng: $s = \\sqrt{\\dfrac{5(75 - 155)^2 + 10(125 - 155)^2 + 9(175 - 155)^2 + 4(225 - 155)^2 + 2(275 - 155)^2}{30}} = 10\\sqrt{31} \\approx 56\\text{ km}$.\n' +
      '• d) Đúng: Chia thành $3$ nhóm: nhóm I ($< 150\\text{ km}$) có $15$ ngày, nhóm II ($[150; 200)$) có $9$ ngày, nhóm III ($\\ge 200\\text{ km}$) có $6$ ngày. $n(\\Omega) = C_{30}^4 = 27405$, $n(A) = C_{15}^2 C_9^1 C_6^1 + C_{15}^1 C_9^2 C_6^1 + C_{15}^1 C_9^1 C_6^2 = 5670 + 3240 + 2025 = 10935$. Vậy $P(A) = \\dfrac{10935}{27405} = \\dfrac{81}{203}$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Điểm $O$ không đồng phẳng với bốn điểm $A, B, C, D$, đồng thời bốn điểm $A, B, C, D$ cùng nằm trên một mặt phẳng. Biết $2\\overrightarrow{OD} = x\\overrightarrow{OA} + y\\overrightarrow{OB} + \\overrightarrow{OC}$ ($x, y > 0$). Khi đó, giá trị nhỏ nhất của $\\dfrac{1}{x} + \\dfrac{9}{y}$ bằng bao nhiêu?',
    correctAnswer: '16',
    explanation:
      'Từ giả thiết suy ra $\\overrightarrow{OC} = 2\\overrightarrow{OD} - x\\overrightarrow{OA} - y\\overrightarrow{OB}$.\n' +
      'Vì $O$ không thuộc $(ABCD)$ còn $A, B, C, D$ đồng phẳng nên tổng các hệ số phải bằng $1$: $2 - x - y = 1 \\Leftrightarrow x + y = 1$ (với $x, y > 0$).\n' +
      'Khi đó $\\dfrac{1}{x} + \\dfrac{9}{y} = \\left(\\dfrac{1}{x} + \\dfrac{9}{y}\\right)(x + y) = 10 + \\dfrac{y}{x} + \\dfrac{9x}{y} \\ge 10 + 2\\sqrt{\\dfrac{y}{x}\\cdot\\dfrac{9x}{y}} = 16$.\n' +
      'Dấu bằng xảy ra khi $x = \\dfrac{1}{4}, y = \\dfrac{3}{4}$. Vậy giá trị nhỏ nhất là $16$.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Bên trong một vật chứa kín hình nón có thiết diện qua trục là tam giác đều và đường cao bằng $6\\text{ cm}$ có một quả cầu nhỏ bán kính $1\\text{ cm}$, quả cầu nhỏ chuyển động tự do bên trong vật chứa này, thì diện tích quả cầu nhỏ có thể tiếp xúc với hình nón là $V\\pi\\text{ cm}^2$. Tìm $V$.',
    correctAnswer: '15',
    explanation:
      'Thiết diện qua trục là tam giác đều $ABC$ đường cao $6\\text{ cm}$ nên độ dài đường sinh và đường kính đáy đều bằng $4\\sqrt{3}\\text{ cm}$.\n' +
      'Khi quả cầu bán kính $1\\text{ cm}$ tiếp xúc góc $60^\\circ$ ở đỉnh và đáy, khoảng cách từ đỉnh góc đến các tiếp điểm là $\\dfrac{1}{\\tan 30^\\circ} = \\sqrt{3}\\text{ cm}$.\n' +
      '• Trên mặt xung quanh, vùng tiếp xúc là mặt xung quanh của hình nón cụt có bán kính hai đáy là $r_1 = \\dfrac{\\sqrt{3}}{2}\\text{ cm}$, $r_2 = \\dfrac{3\\sqrt{3}}{2}\\text{ cm}$ và đường sinh $l = 4\\sqrt{3} - 2\\sqrt{3} = 2\\sqrt{3}\\text{ cm}$.\n' +
      '  Diện tích xung quanh: $S_{\\text{xq}} = \\pi(r_1 + r_2)l = \\pi \\cdot 2\\sqrt{3} \\cdot 2\\sqrt{3} = 12\\pi\\text{ cm}^2$.\n' +
      '• Trên mặt đáy, vùng tiếp xúc là hình tròn bán kính $R = \\dfrac{4\\sqrt{3} - 2\\sqrt{3}}{2} = \\sqrt{3}\\text{ cm}$, có diện tích $S_{\\text{đáy}} = \\pi(\\sqrt{3})^2 = 3\\pi\\text{ cm}^2$.\n' +
      'Tổng diện tích tiếp xúc là $12\\pi + 3\\pi = 15\\pi\\text{ cm}^2$, vậy $V = 15$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho hình chóp $S.ABCD$ có đáy là hình thoi cạnh bằng $1$, $\\widehat{ABC} = 60^\\circ$. Mặt bên $SAB$ là tam giác đều và nằm trong mặt phẳng vuông góc với mặt phẳng đáy. Gọi $M, N$ lần lượt là trung điểm của $SA$ và $CD$. Khoảng cách giữa hai đường thẳng $BM$ và $SN$ bằng bao nhiêu? (không làm tròn phép tính trung gian và làm tròn kết quả đến hàng phần trăm).',
    correctAnswer: '0,33',
    explanation:
      'Gọi $H$ là trung điểm $AB$, $G$ là giao điểm của $SH$ và $BM$ (nên $G$ là trọng tâm $\\Delta SAB$). Vì $(SAB) \\perp (ABCD)$ nên $SH \\perp (ABCD)$ và $SH = \\dfrac{\\sqrt{3}}{2}$.\n' +
      'Trong mặt phẳng $(SHN)$, kẻ $GE \\parallel SN$ ($E \\in HN$). Khi đó $SN \\parallel (BGE)$ nên $d(BM; SN) = d(S; (BGE)) = 2d(H; (BGE))$.\n' +
      'Ta có $HE = \\dfrac{1}{3}HN = \\dfrac{1}{3}$, $S_{\\Delta BHE} = \\dfrac{1}{2}BH \\cdot HE \\cdot \\sin 120^\\circ = \\dfrac{\\sqrt{3}}{24}$, $V_{GBHE} = \\dfrac{1}{3}GH \\cdot S_{\\Delta BHE} = \\dfrac{1}{3}\\cdot\\dfrac{\\sqrt{3}}{6}\\cdot\\dfrac{\\sqrt{3}}{24} = \\dfrac{1}{144}$.\n' +
      'Lại có $BG = \\dfrac{\\sqrt{3}}{3}$, $GE = \\dfrac{1}{3}SN = \\dfrac{\\sqrt{7}}{6}$ và $BE^2 = \\dfrac{19}{36} = BG^2 + GE^2$ nên $\\Delta BGE$ vuông tại $G$, có $S_{\\Delta BGE} = \\dfrac{1}{2}BG\\cdot GE = \\dfrac{\\sqrt{21}}{36}$.\n' +
      'Suy ra $d(H; (BGE)) = \\dfrac{3V_{GBHE}}{S_{\\Delta BGE}} = \\dfrac{3}{4\\sqrt{21}}$, do đó $d(BM; SN) = \\dfrac{\\sqrt{21}}{14} \\approx 0,33$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Nếu đường thẳng $y = x + a$ là tiếp tuyến của đồ thị hàm số $y = \\ln x$, đồng thời cũng là tiếp tuyến của đồ thị hàm số $y = e^{x + b}$, thì $a + b =$ ______.',
    correctAnswer: '-3',
    explanation:
      '• Tiếp điểm với $y = \\ln x$ có hoành độ $x_1 > 0$ thỏa $y\'(x_1) = \\dfrac{1}{x_1} = 1 \\Rightarrow x_1 = 1 \\Rightarrow y_1 = \\ln 1 = 0$. Thay $(1; 0)$ vào $y = x + a$ được $a = -1$.\n' +
      '• Tiếp điểm với $y = e^{x + b}$ có hoành độ $x_2$ thỏa $y\'(x_2) = e^{x_2 + b} = 1 \\Rightarrow x_2 + b = 0$ và $y_2 = 1$. Thay $(x_2; 1)$ vào $y = x - 1$ được $1 = x_2 - 1 \\Rightarrow x_2 = 2 \\Rightarrow b = -2$.\n' +
      'Vậy $a + b = -1 + (-2) = -3$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Như hình vẽ, biết tích khoảng cách từ điểm $P$ đến hai điểm $F_1(-2; 0)$, $F_2(2; 0)$ bằng $8$. Quỹ tích của điểm $P$ được ký hiệu là đường cong $(V)$. Đường cong $(V)$ cắt trục $Ox$ lần lượt tại hai điểm $M, N$. Tìm giá trị lớn nhất của chu vi tam giác $PMN$ (không làm tròn các phép tính trung gian và làm tròn kết quả đến hàng đơn vị).',
    diagramType: 'DE28_CURVE_P3_Q5',
    correctAnswer: '15',
    explanation:
      'Đặt $P(x; y)$. Từ $PF_1 \\cdot PF_2 = 8$, bình phương hai vế ta được $(x^2 + y^2)^2 - 8(x^2 - y^2) = 48$ (1).\n' +
      'Cho $y = 0 \\Rightarrow x^4 - 8x^2 - 48 = 0 \\Leftrightarrow x^2 = 12$, suy ra $M(2\\sqrt{3}; 0)$, $N(-2\\sqrt{3}; 0)$ và $MN = 4\\sqrt{3}$.\n' +
      'Đặt $t = x^2 + y^2$. Từ (1) ta có $x^2 - y^2 = \\dfrac{t^2 - 48}{8}$ và $4 \\le t < 12$ (do $P \\ne M, N$).\n' +
      'Suy ra $x^2 = \\dfrac{t}{2} + \\dfrac{t^2 - 48}{16}$, $PM^2 + PN^2 = 2t + 24$ và $PM^2 \\cdot PN^2 = (t + 12)^2 - 48x^2 = 288 - 2t^2$.\n' +
      'Do đó $(PM + PN)^2 = 2\\left(t + 12 + \\sqrt{288 - 2t^2}\\right)$.\n' +
      'Xét $f(t) = t + \\sqrt{288 - 2t^2}$ trên $[4; 12)$, đạo hàm $f\'(t) = 0 \\Leftrightarrow t = 4\\sqrt{3}$, đạt cực đại $f_{\\max} = 12\\sqrt{3}$.\n' +
      'Suy ra $(PM + PN)_{\\max} = 2\\sqrt{6 + 6\\sqrt{3}}$, nên chu vi lớn nhất là $4\\sqrt{3} + 2\\sqrt{6 + 6\\sqrt{3}} \\approx 15$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Có một con rắn tham ăn, mỗi ngày chiều dài của nó tăng thêm $1$ đơn vị. Đuôi rắn ở vị trí $(0; 0)$. Ngày thứ nhất, đầu rắn ở vị trí $(0; 1)$. Đầu rắn di chuyển theo quy luật như hình vẽ.\n' +
      'Gọi $p(n)$ là tọa độ vị trí của đầu rắn vào ngày thứ $n$. Chẳng hạn $p(1) = (0; 1)$, $p(2) = (1; 1)$, $p(3) = (1; 0)$, $p(4) = (2; 0)$, $p(5) = (2; 1)$, $p(6) = (2; 2)$, $p(7) = (1; 2)$, $p(8) = (0; 2), \\dots$\n' +
      'Chọn ngẫu nhiên $3$ ngày phân biệt trong $40$ ngày liên tiếp từ ngày thứ $1985$ đến ngày thứ $2024$. Tính xác suất để ba vị trí của đầu rắn trong ba ngày được chọn thẳng hàng (làm tròn kết quả đến hàng phần trăm).',
    diagramType: 'DE28_SNAKE_P3_Q6',
    correctAnswer: '0,51',
    explanation:
      'Chia đường đi thành các chu kỳ $k = 1, 2, 3, \\dots$, mỗi chu kỳ $k$ gồm $k$ bước lên, $2k - 1$ bước ngang, $k$ bước xuống và $1$ bước ngang, tổng cộng $4k$ bước.\n' +
      'Sau $m$ chu kỳ hoàn chỉnh, tổng số bước là $S = \\sum_{k=1}^m 4k = 2m(m + 1)$.\n' +
      'Với $m = 31$, ta có $2 \\cdot 31 \\cdot 32 = 1984$. Vì $m = 31$ lẻ nên cuối chu kỳ $31$ đầu rắn ở vị trí $p(1984) = (32; 0)$.\n' +
      'Trong $40$ ngày từ ngày $1985$ đến ngày $2024$ (là $40$ bước đầu của chu kỳ $32$):\n' +
      '• $32$ ngày đầu (từ $1985$ đến $2016$): đầu rắn đi lên qua $32$ điểm $(32; 1), (32; 2), \\dots, (32; 32)$ cùng nằm trên đường thẳng $x = 32$.\n' +
      '• $8$ ngày tiếp theo (từ $2017$ đến $2024$): đầu rắn đi sang trái qua $(31; 32), \\dots, (24; 32)$; kể cả $(32; 32)$ có đúng $9$ điểm cùng nằm trên đường thẳng $y = 32$.\n' +
      'Ba điểm thẳng hàng xảy ra khi cả $3$ điểm cùng thuộc $x = 32$ hoặc cùng thuộc $y = 32$ (không trùng lặp vì hai đường thẳng chỉ giao nhau tại $1$ điểm).\n' +
      'Vậy xác suất cần tìm là $P = \\dfrac{C_{32}^3 + C_9^3}{C_{40}^3} = \\dfrac{4960 + 84}{9880} = \\dfrac{97}{190} \\approx 0,51$.',
  },
];
