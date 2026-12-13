import { Question } from '../types';

export const QUESTIONS_DE29: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hình hộp $ABCD.A\'B\'C\'D\'$ (hình vẽ). Đẳng thức nào sau đây sai?',
    diagramType: 'DE29_BOX_P1_Q1',
    options: [
      { key: 'A', text: '$\\overrightarrow{AB\'} + \\overrightarrow{CB} = \\overrightarrow{AC\'}$.' },
      { key: 'B', text: '$\\overrightarrow{AC} + \\overrightarrow{BB\'} = \\overrightarrow{AC\'}$.' },
      { key: 'C', text: '$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$.' },
      { key: 'D', text: '$\\overrightarrow{AD} + \\overrightarrow{CC\'} = \\overrightarrow{AD\'}$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Trong hình hộp $ABCD.A\'B\'C\'D\'$, ta có $\\overrightarrow{AB\'} + \\overrightarrow{BC} = \\overrightarrow{AB\'} + \\overrightarrow{B\'C\'} = \\overrightarrow{AC\'}$.\n' +
      'Còn $\\overrightarrow{AB\'} + \\overrightarrow{CB} \\ne \\overrightarrow{AC\'}$ (vì $\\overrightarrow{CB} = -\\overrightarrow{BC}$). Do đó đẳng thức sai là A.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Tập nghiệm của bất phương trình $(0,21)^x < 1$ là',
    options: [
      { key: 'A', text: '$(-\\infty; 0]$.' },
      { key: 'B', text: '$[0; +\\infty)$.' },
      { key: 'C', text: '$(-\\infty; 0)$.' },
      { key: 'D', text: '$(0; +\\infty)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Vì cơ số $0 < 0,21 < 1$ nên $(0,21)^x < 1 = (0,21)^0 \\Leftrightarrow x > 0$.\n' +
      'Vậy tập nghiệm của bất phương trình là $(0; +\\infty)$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = \\dfrac{ax^2 + bx + c}{mx + n}$ (với $a \\ne 0; m \\ne 0$) có đồ thị như hình vẽ dưới đây. Phương trình đường tiệm cận xiên của đồ thị hàm số đã cho là:',
    diagramType: 'DE29_GRAPH_P1_Q3',
    options: [
      { key: 'A', text: '$y = 2x + 2$.' },
      { key: 'B', text: '$y = x - 2$.' },
      { key: 'C', text: '$y = 2x - 2$.' },
      { key: 'D', text: '$y = x + 2$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gọi đường tiệm cận xiên có phương trình $d: y = ax + b$.\n' +
      'Dựa vào hình vẽ, $d$ đi qua hai điểm $A(2; 0)$ và $B(0; -2)$ nên ta có hệ $2a + b = 0$ và $b = -2$, suy ra $a = 1, b = -2$.\n' +
      'Vậy phương trình đường tiệm cận xiên là $y = x - 2$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số bậc ba $y = f(x)$ có đồ thị là đường cong trong hình vẽ dưới đây. Hàm số $y = f(x)$ đồng biến trên khoảng',
    diagramType: 'DE29_GRAPH_P1_Q4',
    options: [
      { key: 'A', text: '$(-\\infty; 0)$.' },
      { key: 'B', text: '$(-2; 0)$.' },
      { key: 'C', text: '$(-4; +\\infty)$.' },
      { key: 'D', text: '$(0; +\\infty)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Dựa vào đồ thị, đồ thị hàm số $y = f(x)$ đi lên từ trái sang phải trên các khoảng $(-\\infty; -2)$ và $(0; +\\infty)$.\n' +
      'Do đó hàm số đồng biến trên khoảng $(0; +\\infty)$.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian $Oxyz$, cho điểm $A(-5; 2; 3)$ và $B$ là điểm đối xứng với $A$ qua trục $Oy$. Độ dài đoạn thẳng $AB$ bằng',
    options: [
      { key: 'A', text: '$\\sqrt{34}$.' },
      { key: 'B', text: '$2\\sqrt{38}$.' },
      { key: 'C', text: '$2\\sqrt{34}$.' },
      { key: 'D', text: '$\\sqrt{38}$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Vì $B$ là điểm đối xứng với $A(-5; 2; 3)$ qua trục $Oy$ nên $B(5; 2; -3)$.\n' +
      'Ta có $\\overrightarrow{AB} = (10; 0; -6)$, suy ra $AB = \\sqrt{10^2 + 0^2 + (-6)^2} = \\sqrt{136} = 2\\sqrt{34}$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số bậc ba có bảng biến thiên như hình vẽ dưới đây. Giá trị cực tiểu của hàm số là',
    diagramType: 'DE29_BBT_P1_Q6',
    options: [
      { key: 'A', text: '$2$.' },
      { key: 'B', text: '$1$.' },
      { key: 'C', text: '$-1$.' },
      { key: 'D', text: '$-2$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Dựa vào bảng biến thiên, hàm số đạt cực tiểu tại $x = -1$ với giá trị cực tiểu $y_{\\text{CT}} = -2$.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $f(x)$ là hàm số chẵn. Khi $x < 0$, $f(x) = \\dfrac{x - 2}{2^x}$. Khi đó $f(1) =$',
    options: [
      { key: 'A', text: '$\\dfrac{3}{2}$.' },
      { key: 'B', text: '$-\\dfrac{3}{2}$.' },
      { key: 'C', text: '$6$.' },
      { key: 'D', text: '$-6$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Vì hàm số $f(x)$ là hàm số chẵn nên $f(-x) = f(x)$.\n' +
      'Ta có $f(1) = f(-1) = \\dfrac{-1 - 2}{2^{-1}} = \\dfrac{-3}{\\frac{1}{2}} = -6$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Để chuẩn bị cho tiết học “Mạng xã hội: lợi và hại” (Hoạt động thực hành trải nghiệm môn Toán, lớp 10), giáo viên đã khảo sát thời gian sử dụng mạng xã hội trong một ngày của học sinh trong lớp 10A1 mình dạy và thu được mẫu số liệu như sau:\n' +
      'Thời gian trung bình (phút) sử dụng mạng xã hội của học sinh lớp 10A1 xấp xỉ bằng',
    diagramType: 'DE29_TABLE_P1_Q8',
    options: [
      { key: 'A', text: '$35$.' },
      { key: 'B', text: '$30,5$.' },
      { key: 'C', text: '$36,3$.' },
      { key: 'D', text: '$33,6$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Cỡ mẫu $n = 5 + 10 + 15 + 7 + 5 + 3 = 45$. Giá trị đại diện của các nhóm lần lượt là $15; 25; 35; 45; 55; 65$.\n' +
      'Thời gian trung bình là $\\bar{x} = \\dfrac{1}{45}(5 \\cdot 15 + 10 \\cdot 25 + 15 \\cdot 35 + 7 \\cdot 45 + 5 \\cdot 55 + 3 \\cdot 65) = \\dfrac{1635}{45} \\approx 36,3$ (phút).',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hình nón có chiều cao bằng $1$, góc giữa đường sinh và mặt phẳng đáy bằng $30^\\circ$. Thể tích của khối nón bằng',
    options: [
      { key: 'A', text: '$\\pi$.' },
      { key: 'B', text: '$\\sqrt{3}\\pi$.' },
      { key: 'C', text: '$2\\pi$.' },
      { key: 'D', text: '$3\\pi$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Gọi $h = 1$ là chiều cao và $r$ là bán kính đáy của hình nón. Vì góc giữa đường sinh và mặt phẳng đáy bằng $30^\\circ$ nên $\\tan 30^\\circ = \\dfrac{h}{r} = \\dfrac{1}{r} \\Rightarrow r = \\sqrt{3}$.\n' +
      'Thể tích khối nón là $V = \\dfrac{1}{3}\\pi r^2 h = \\dfrac{1}{3}\\pi \\cdot (\\sqrt{3})^2 \\cdot 1 = \\pi$.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Gọi $S_n$ là tổng $n$ số hạng đầu của cấp số nhân $(a_n)$ có các số hạng khác $0$. Nếu $S_9 + 7S_6 = 8S_3$ thì công bội của cấp số nhân $(a_n)$ bằng',
    options: [
      { key: 'A', text: '$2$.' },
      { key: 'B', text: '$\\dfrac{1}{2}$.' },
      { key: 'C', text: '$-\\dfrac{1}{2}$.' },
      { key: 'D', text: '$-2$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Gọi công bội của cấp số nhân $(a_n)$ là $q$ ($q \\ne 0$). Theo tính chất của cấp số nhân, ba tổng $S_3$, $S_6 - S_3$, $S_9 - S_6$ lập thành cấp số nhân có công bội $q^3$, nên $S_9 - S_6 = q^3(S_6 - S_3)$.\n' +
      'Từ giả thiết $S_9 + 7S_6 = 8S_3 \\Leftrightarrow S_9 - S_6 = -8(S_6 - S_3)$.\n' +
      'Do $S_6 - S_3 = q^3 a_1(1 + q + q^2) \\ne 0$, suy ra $q^3 = -8 \\Rightarrow q = -2$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Xòe bàn tay trái và bắt đầu đếm từ ngón cái theo thứ tự như hình vẽ: $1, 2, 3, 4, 5, 6, 7, 8, 9, 10, \\dots$ Hỏi khi đếm đến số $106$ thì rơi vào ngón tay nào?',
    diagramType: 'DE29_HAND_P1_Q11',
    options: [
      { key: 'A', text: 'Ngón cái.' },
      { key: 'B', text: 'Ngón trỏ.' },
      { key: 'C', text: 'Ngón giữa.' },
      { key: 'D', text: 'Ngón áp út.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Quy luật đếm lặp lại theo chu kỳ $8$ số: $1$ (ngón cái), $2$ (ngón trỏ), $3$ (ngón giữa), $4$ (ngón áp út), $5$ (ngón út), $6$ (ngón áp út), $7$ (ngón giữa), $8$ (ngón trỏ).\n' +
      'Ta có $106 = 13 \\cdot 8 + 2$ (chia $8$ dư $2$), do đó số $106$ rơi vào ngón trỏ.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Lớp $12A8$ của trường THPT $X$ có $41$ học sinh được đánh số thứ tự từ $1$ đến $41$. Cô giáo chọn ngẫu nhiên $3$ bạn để làm nhiệm vụ kiểm tra vở bài tập của các bạn trong lớp. Xác suất để $3$ bạn được chọn có số thứ tự lập thành một cấp số cộng là $\\dfrac{a}{b}$ (với $a, b \\in \\mathbb{N}^*$, $\\dfrac{a}{b}$ là phân số tối giản). Tính $S = 2a + b$.',
    options: [
      { key: 'A', text: '$553$.' },
      { key: 'B', text: '$573$.' },
      { key: 'C', text: '$653$.' },
      { key: 'D', text: '$613$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Số phần tử không gian mẫu là $n(\\Omega) = C_{41}^3 = 10660$.\n' +
      'Để ba số $a < b < c$ thuộc $\\{1; \\dots; 41\\}$ lập thành cấp số cộng thì $b = \\dfrac{a + c}{2}$, tức là $a$ và $c$ phải cùng chẵn hoặc cùng lẻ (khi chọn được $a < c$, số $b$ xác định duy nhất).\n' +
      '• Từ $1$ đến $41$ có $20$ số chẵn $\\Rightarrow$ có $C_{20}^2 = 190$ cặp cùng chẵn.\n' +
      '• Từ $1$ đến $41$ có $21$ số lẻ $\\Rightarrow$ có $C_{21}^2 = 210$ cặp cùng lẻ.\n' +
      'Suy ra $n(A) = 190 + 210 = 400$, do đó $P(A) = \\dfrac{400}{10660} = \\dfrac{20}{533}$.\n' +
      'Vậy $a = 20, b = 533 \\Rightarrow S = 2a + b = 573$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong không gian $Oxyz$, cho khối lập phương $ABCDEFGH$ như hình vẽ, biết $A(0; 0; 0)$, $B(3; -3; 3)$, $G(0; 0; 9)$, $H(-3; 3; 6)$.',
    diagramType: 'DE29_CUBE_P2_Q1',
    statements: [
      {
        key: 'a',
        text: 'Cạnh của khối lập phương có độ dài $3\\sqrt{3}$, thể tích của khối lập phương bằng $81\\sqrt{3}$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Tứ giác $ABGH$ là hình chữ nhật có diện tích bằng $27\\sqrt{2}$.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Góc giữa hai véc-tơ $\\overrightarrow{AB}$ và $\\overrightarrow{AG}$ bằng $\\arccos\\dfrac{\\sqrt{3}}{3}$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Mặt phẳng đi qua trung điểm của các cạnh $BC, CG, AD, DH$ chia khối lập phương thành hai phần, trong đó thể tích phần nhỏ bằng $\\dfrac{1}{4}$ thể tích khối lập phương.',
        correct: false,
      },
    ],
    explanation:
      'a) Đúng. Ta có $\\overrightarrow{AB} = (3; -3; 3) \\Rightarrow AB = \\sqrt{3^2 + (-3)^2 + 3^2} = 3\\sqrt{3}$, nên $V = (3\\sqrt{3})^3 = 81\\sqrt{3}$.\n' +
      'b) Đúng. Ta có $\\overrightarrow{BG} = (-3; 3; 6) = \\overrightarrow{AH}$ và $\\overrightarrow{AB} \\cdot \\overrightarrow{BG} = -9 - 9 + 18 = 0$, nên $ABGH$ là hình chữ nhật với $AB = 3\\sqrt{3}, BG = 3\\sqrt{6} \\Rightarrow S_{ABGH} = 3\\sqrt{3} \\cdot 3\\sqrt{6} = 27\\sqrt{2}$.\n' +
      'c) Đúng. $\\overrightarrow{AG} = (0; 0; 9) \\Rightarrow \\cos(\\overrightarrow{AB}, \\overrightarrow{AG}) = \\dfrac{27}{3\\sqrt{3} \\cdot 9} = \\dfrac{\\sqrt{3}}{3}$, nên góc giữa hai véc-tơ bằng $\\arccos\\dfrac{\\sqrt{3}}{3}$.\n' +
      'd) Sai. Mặt phẳng cắt tạo thành một hình lăng trụ đứng có cùng chiều cao với khối lập phương và đáy là tam giác vuông có hai cạnh góc vuông bằng nửa cạnh hình vuông, diện tích đáy bằng $\\dfrac{1}{2}\\cdot\\dfrac{1}{2}\\cdot\\dfrac{1}{2} = \\dfrac{1}{8}$ diện tích mặt. Vậy thể tích phần nhỏ bằng $\\dfrac{1}{8}$ thể tích khối lập phương.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Một hạt chuyển động trên một đường thẳng có gắn một trục tọa độ với gốc tọa độ là vị trí hạt bắt đầu chuyển động. Tọa độ của hạt trên trục tại thời điểm $t$ (đơn vị: giây) kể từ khi xuất phát được cho bởi công thức $x(t) = 2t - 3\\ln(t + 1)$ (đơn vị: mét), $t \\ge 0$. Hàm số $v(t) = x\'(t)$ (đơn vị: mét/giây), biểu thị vận tốc chuyển động của hạt.',
    statements: [
      {
        key: 'a',
        text: 'Quãng đường mà hạt đi được trong $3$ giây đầu tiên là $1,84\\text{ m}$ (làm tròn kết quả đến hàng phần trăm).',
        correct: false,
      },
      {
        key: 'b',
        text: 'Hạt đứng yên tại thời điểm $t = 0,5\\text{ s}$.',
        correct: true,
      },
      {
        key: 'c',
        text: '$v(t) = 2 - \\dfrac{3}{t + 1}$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Vận tốc ban đầu của hạt là $1\\text{ (m/s)}$.',
        correct: false,
      },
    ],
    explanation:
      'c) Đúng. Đạo hàm của $x(t)$ là $v(t) = x\'(t) = 2 - \\dfrac{3}{t + 1}$.\n' +
      'b) Đúng. Hạt đứng yên khi $v(t) = 0 \\Leftrightarrow 2 - \\dfrac{3}{t + 1} = 0 \\Leftrightarrow t = 0,5\\text{ s}$.\n' +
      'a) Sai. Trên $[0; 0,5]$, $v(t) \\le 0$ nên hạt đi lùi từ $x(0) = 0$ đến $x(0,5) = 1 - 3\\ln 1,5$; trên $[0,5; 3]$, $v(t) \\ge 0$ nên hạt đi tiến đến $x(3) = 6 - 3\\ln 4$.\n' +
      'Tổng quãng đường đi được là $S = |x(0,5) - x(0)| + |x(3) - x(0,5)| = 4 - 3\\ln 4 + 6\\ln 1,5 \\approx 2,27\\text{ m} \\ne 1,84\\text{ m}$.\n' +
      'd) Sai. Vận tốc ban đầu của hạt là $v(0) = 2 - 3 = -1\\text{ (m/s)}$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Lớp $12A$ có $40$ học sinh, trong đó có $7$ em tham gia Câu lạc bộ Toán học của trường. Điểm kiểm tra khảo sát chất lượng đầu năm môn Toán của cả lớp được thống kê trong bảng sau:',
    diagramType: 'DE29_TABLE_P2_Q3',
    statements: [
      {
        key: 'a',
        text: 'Khoảng biến thiên mẫu số liệu là $5$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Có ít nhất $13$ học sinh có điểm thi thấp hơn điểm trung bình cả lớp.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Hơn $67\\%$ học sinh trong lớp đạt điểm thi từ $8$ trở lên.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Biết rằng cả $7$ học sinh trong Câu lạc bộ Toán học đều có điểm thi không dưới $8$. Chọn ngẫu nhiên $6$ học sinh trong lớp $12A$ có điểm thi không dưới $8$. Xác suất có ít nhất $2$ em thuộc Câu lạc bộ Toán học được chọn là $\\dfrac{3541}{91309}$.',
        correct: false,
      },
    ],
    explanation:
      'a) Đúng. Khoảng biến thiên của mẫu số liệu ghép nhóm là $R = 10 - 5 = 5$.\n' +
      'b) Đúng. Điểm trung bình cả lớp là $\\bar{x} = \\dfrac{2\\cdot 5,5 + 3\\cdot 6,5 + 8\\cdot 7,5 + 15\\cdot 8,5 + 12\\cdot 9,5}{40} = 8,3$. Tổng số học sinh ở ba nhóm $[5; 6)$, $[6; 7)$ và $[7; 8)$ là $2 + 3 + 8 = 13$ học sinh (đều nhỏ hơn $8 < 8,3$), nên có ít nhất $13$ học sinh thấp hơn điểm trung bình.\n' +
      'c) Đúng. Số học sinh đạt từ $8$ điểm trở lên là $15 + 12 = 27$, chiếm tỉ lệ $\\dfrac{27}{40} = 67,5\\% > 67\\%$.\n' +
      'd) Sai. Trong $27$ học sinh điểm không dưới $8$ có $7$ học sinh CLB Toán và $20$ học sinh không thuộc CLB. Số cách chọn $6$ em là $C_{27}^6$. Biến cố đối (chọn $0$ hoặc $1$ em CLB) có $C_{20}^6 + C_7^1 C_{20}^5$ cách, nên xác suất cần tìm là $1 - \\dfrac{C_{20}^6 + C_7^1 C_{20}^5}{C_{27}^6} = 1 - \\dfrac{24548}{49335} = \\dfrac{24787}{49335}$.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Như hình vẽ, trong góc phần tư thứ nhất có ba đường cong $C_1: y = \\dfrac{1}{x}$, $C_2: y = \\dfrac{2}{x}$, $C_3: y = \\dfrac{k}{x}$ ($k > 2$).\n' +
      'Từ điểm $P$ thuộc đường cong $C_1$, kẻ các đường thẳng song song với trục $Ox$, trục $Oy$. Gọi các giao điểm của các đường thẳng này với đường cong $C_2$ lần lượt là $A, B$ và với đường cong $C_3$ lần lượt là $C, D$.',
    diagramType: 'DE29_CURVES_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Đoạn thẳng $AB$ song song với đoạn thẳng $CD$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Nếu $k = 3$ thì $CD = 3AB$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Diện tích tam giác $PAB$ không phụ thuộc vào vị trí của điểm $P$ trên đường cong.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Khi $k = 4$, độ dài đoạn thẳng $CD$ đạt giá trị nhỏ nhất bằng $3\\sqrt{2}$.',
        correct: true,
      },
    ],
    explanation:
      'Đặt $P\\left(a; \\dfrac{1}{a}\\right)$ với $a > 0$. Khi đó $A\\left(a; \\dfrac{2}{a}\\right)$, $B\\left(2a; \\dfrac{1}{a}\\right)$, $C\\left(a; \\dfrac{k}{a}\\right)$ và $D\\left(ka; \\dfrac{1}{a}\\right)$.\n' +
      'a) Đúng. Hệ số góc của $AB$ là $\\dfrac{\\frac{1}{a} - \\frac{2}{a}}{2a - a} = -\\dfrac{1}{a^2}$, hệ số góc của $CD$ là $\\dfrac{\\frac{1}{a} - \\frac{k}{a}}{ka - a} = -\\dfrac{1}{a^2}$ (và $k > 2$), nên $AB \\parallel CD$.\n' +
      'b) Sai. Vì $AB \\parallel CD$ nên $\\dfrac{CD}{AB} = \\dfrac{PD}{PB} = \\dfrac{ka - a}{2a - a} = k - 1$. Khi $k = 3$ thì $CD = 2AB$.\n' +
      'c) Đúng. Tam giác $PAB$ vuông tại $P$ có $PA = \\dfrac{1}{a}$, $PB = a$, nên $S_{\\Delta PAB} = \\dfrac{1}{2} \\cdot \\dfrac{1}{a} \\cdot a = \\dfrac{1}{2}$ (không phụ thuộc $a$).\n' +
      'd) Đúng. Khi $k = 4$, $CD = \\sqrt{(3a)^2 + \\left(-\\dfrac{3}{a}\\right)^2} = 3\\sqrt{a^2 + \\dfrac{1}{a^2}} \\ge 3\\sqrt{2}$ (theo bất đẳng thức Cô-si, dấu bằng xảy ra khi $a = 1$).',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho năm số dương $a_1, a_2, a_3, a_4, a_5$ thỏa mãn $a_{k+1} = \\log_2 a_k$ với $k \\in \\{1, 2, 3, 4\\}$ và $a_5 = 1$. Với $n \\in \\{3, 4, 5\\}$, đặt $P = \\dfrac{4^{a_2 + a_3 + \\cdots + a_n}}{a_2^2 a_3^2 \\cdots a_{n-1}^2}$. Tính $\\sqrt[4]{P}$.',
    correctAnswer: '256',
    explanation:
      'Từ $a_{k+1} = \\log_2 a_k \\Rightarrow a_k = 2^{a_{k+1}}$ với $k \\in \\{1, 2, 3, 4\\}$.\n' +
      'Nhân từng vế các đẳng thức $2^{a_2} = a_1, 2^{a_3} = a_2, \\dots, 2^{a_n} = a_{n-1}$ ta được $2^{a_2 + a_3 + \\cdots + a_n} = a_1 a_2 \\cdots a_{n-1}$.\n' +
      'Suy ra $4^{a_2 + a_3 + \\cdots + a_n} = (a_1 a_2 \\cdots a_{n-1})^2$, do đó $P = \\dfrac{(a_1 a_2 \\cdots a_{n-1})^2}{a_2^2 a_3^2 \\cdots a_{n-1}^2} = a_1^2$.\n' +
      'Từ $a_5 = 1 \\Rightarrow a_4 = 2^1 = 2 \\Rightarrow a_3 = 2^2 = 4 \\Rightarrow a_2 = 2^4 = 16 \\Rightarrow a_1 = 2^{16}$.\n' +
      'Vậy $P = (2^{16})^2 = 2^{32} \\Rightarrow \\sqrt[4]{P} = 2^8 = 256$.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Một kỹ sư thiết kế mô hình trang trí cho một sân khấu nổi có dạng hình lập phương $ABCD.A_1B_1C_1D_1$ với độ dài các cạnh bằng $5\\text{ m}$. Để tạo ra nét độc đáo cho sân khấu, người kỹ sư muốn thiết kế một dàn đèn ánh sáng nối từ một điểm $M$ trên đoạn thẳng $AD_1$ xuống một điểm $N$ trên đoạn thẳng $BD$ thỏa mãn $AM = DN$. Dàn đèn ánh sáng có chiều dài ngắn nhất là bao nhiêu mét (không làm tròn các phép tính trung gian, làm tròn kết quả đến hàng phần trăm)?',
    diagramType: 'DE29_CUBE_P3_Q2',
    correctAnswer: '2,89',
    explanation:
      'Gắn hệ trục tọa độ $Oxyz$ với $A(0; 0; 0)$, $B(5; 0; 0)$, $D(0; 5; 0)$, $A_1(0; 0; 5)$, $D_1(0; 5; 5)$.\n' +
      'Đặt $AM = DN = a\\sqrt{2}$ với $0 \\le a \\le 5$. Khi đó $M(0; a; a)$ và $N(a; 5 - a; 0)$.\n' +
      'Độ dài đoạn thẳng $MN$ là:\n' +
      '$MN = \\sqrt{a^2 + (2a - 5)^2 + a^2} = \\sqrt{6a^2 - 20a + 25} = \\sqrt{6\\left(a - \\dfrac{5}{3}\\right)^2 + \\dfrac{25}{3}} \\ge \\dfrac{5\\sqrt{3}}{3}$.\n' +
      'Dấu bằng xảy ra khi $a = \\dfrac{5}{3}$. Vậy độ dài ngắn nhất của dàn đèn là $\\dfrac{5\\sqrt{3}}{3} \\approx 2,89\\text{ (m)}$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho hình chóp cụt tam giác đều $ABC.A_1B_1C_1$, biết diện tích tam giác $A_1B_1C_1$ bằng $4\\sqrt{3}$, diện tích tam giác $ABC$ bằng $9\\sqrt{3}$ và thể tích của hình chóp cụt bằng $\\dfrac{38\\sqrt{2}}{3}$. Diện tích mặt cầu ngoại tiếp hình chóp cụt bằng $V\\pi$, $V \\in \\mathbb{N}^*$. Tìm $V$.',
    correctAnswer: '54',
    explanation:
      'Vì các đáy là tam giác đều nên $S_{A_1B_1C_1} = \\dfrac{\\sqrt{3}}{4}(A_1B_1)^2 = 4\\sqrt{3} \\Rightarrow A_1B_1 = 4$ và $S_{ABC} = \\dfrac{\\sqrt{3}}{4}(AB)^2 = 9\\sqrt{3} \\Rightarrow AB = 6$.\n' +
      'Gọi $h$ là chiều cao hình chóp cụt. Ta có $\\dfrac{1}{3}h(4\\sqrt{3} + \\sqrt{4\\sqrt{3}\\cdot 9\\sqrt{3}} + 9\\sqrt{3}) = \\dfrac{38\\sqrt{2}}{3} \\Rightarrow 19\\sqrt{3}\\,h = 38\\sqrt{2} \\Rightarrow h = \\dfrac{2\\sqrt{6}}{3}$.\n' +
      'Bán kính đường tròn ngoại tiếp hai đáy là $R_1 = A_1O_1 = \\dfrac{4\\sqrt{3}}{3}$ và $R_2 = AO_2 = 2\\sqrt{3}$.\n' +
      'Tâm mặt cầu ngoại tiếp $O$ nằm trên trục $O_1O_2$. Đặt $OO_2 = t$ (với $O$ nằm về phía ngoài đáy $ABC$), từ $OA = OA_1$ ta có:\n' +
      '$\\left(t + \\dfrac{2\\sqrt{6}}{3}\\right)^2 + \\left(\\dfrac{4\\sqrt{3}}{3}\\right)^2 = t^2 + (2\\sqrt{3})^2 \\Rightarrow t = \\dfrac{\\sqrt{6}}{2}$.\n' +
      'Do đó $R^2 = t^2 + R_2^2 = \\dfrac{6}{4} + 12 = \\dfrac{27}{2}$, suy ra diện tích mặt cầu là $S = 4\\pi R^2 = 54\\pi$. Vậy $V = 54$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Cho hàm bậc ba $f(x)$ có hệ số của số hạng bậc cao nhất bằng $1$ và $f(-2) > 0$. Từ điểm $(-2; f(-2))$, hạ các đường vuông góc xuống trục $Ox$ và trục $Oy$, gọi chân đường vuông góc lần lượt là $A$ và $B$. Đường thẳng $AB$ có phương trình $y = g(x)$.\n' +
      'Biết hai đồ thị $y = f(x)$ và $y = |g(x)|$ chỉ giao nhau tại hai điểm phân biệt $B, C$. Nếu $AB = 2AC$, hãy tính $10f(1)$.',
    correctAnswer: '156',
    explanation:
      'Ta có $A(-2; 0)$, $B(0; f(-2))$ với $f(-2) > 0$ nên đường thẳng $AB$ có hệ số góc dương bằng $\\dfrac{f(-2)}{2}$.\n' +
      'Vì $y = f(x)$ là hàm bậc ba hệ số bậc cao nhất dương và chỉ giao $y = |g(x)|$ tại hai điểm $B, C$ nên $y = f(x)$ phải tiếp xúc với $AB$ tại $B$, đồng thời $f(0) = f(-2)$.\n' +
      'Do đó tồn tại $k \\in (-2; 0)$ sao cho $f(x) = x(x + 2)(x - k) + f(-2)$.\n' +
      'Tiếp xúc tại $B$ cho $f\'(0) = -2k = \\dfrac{f(-2)}{2} \\Rightarrow f(-2) = -4k$, nên $f(x) = x(x + 2)(x - k) - 4k$.\n' +
      'Điểm $C$ nằm trên nhánh trái của $y = |g(x)|$ (đối xứng góc với $AB$ qua $x = -2$) và $AC = \\dfrac{1}{2}AB$, suy ra $x_C = -2 - 1 = -3$ và $y_C = \\dfrac{f(-2)}{2} = -2k$.\n' +
      'Thay $C(-3; -2k)$ vào $f(x)$: $(-3)(-1)(-3 - k) - 4k = -2k \\Leftrightarrow -9 - 7k = -2k \\Leftrightarrow k = -\\dfrac{9}{5}$.\n' +
      'Vậy $f(x) = x(x + 2)\\left(x + \\dfrac{9}{5}\\right) + \\dfrac{36}{5} \\Rightarrow f(1) = 1 \\cdot 3 \\cdot \\dfrac{14}{5} + \\dfrac{36}{5} = \\dfrac{78}{5} \\Rightarrow 10f(1) = 156$.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Khảo sát số giờ làm thêm mỗi tuần của $60$ nhân viên, người ta thu được mẫu số liệu ghép nhóm gồm ba nhóm: $[4; 8), [8; 12), [12; 16)$, có tần số tương ứng là $n_1, n_2, n_3 \\in \\mathbb{N}^*$. Biết $n_1, n_2, n_3$ theo thứ tự lập thành một cấp số cộng và tứ phân vị thứ ba của mẫu số liệu ghép nhóm là $Q_3 = 13$ giờ. Chọn ngẫu nhiên đồng thời $4$ nhân viên trong $60$ nhân viên trên. Tính xác suất để tổng các giá trị đại diện của nhóm chứa $4$ nhân viên được chọn bằng $40$ giờ. Làm tròn kết quả đến hàng phần trăm.',
    correctAnswer: '0,24',
    explanation:
      'Vì $n_1, n_2, n_3$ lập thành cấp số cộng và $n_1 + n_2 + n_3 = 60$ nên $n_2 = 20$; đặt $n_1 = 20 - d$, $n_3 = 20 + d$.\n' +
      'Vì $Q_3 = 13 \\in [12; 16)$ và $\\dfrac{3N}{4} = 45$, áp dụng công thức tứ phân vị thứ ba:\n' +
      '$13 = 12 + \\dfrac{45 - (40 - d)}{20 + d} \\cdot 4 \\Leftrightarrow 4(5 + d) = 20 + d \\Leftrightarrow d = 0 \\Rightarrow n_1 = n_2 = n_3 = 20$.\n' +
      'Giá trị đại diện của ba nhóm lần lượt là $6; 10; 14$. Gọi $a, b, c$ là số nhân viên chọn từ ba nhóm: $a + b + c = 4$ và $6a + 10b + 14c = 40 \\Leftrightarrow a = c$.\n' +
      'Có $3$ trường hợp $(a, b, c) \\in \\{(0, 4, 0), (1, 2, 1), (2, 0, 2)\\}$, nên số cách chọn thuận lợi là:\n' +
      '$n(A) = C_{20}^4 + C_{20}^1 C_{20}^2 C_{20}^1 + C_{20}^2 C_{20}^2 = 4845 + 76000 + 36100 = 116945$.\n' +
      'Xác suất cần tìm là $P(A) = \\dfrac{116945}{C_{60}^4} = \\dfrac{116945}{487635} = \\dfrac{1231}{5133} \\approx 0,24$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Trong mặt phẳng tọa độ $Oxy$, cho parabol $(C): y^2 = x$ và điểm $M(1; 0)$. Đường thẳng $l$ đi qua $M$, có hệ số góc và cắt $(C)$ tại hai điểm $A, B$, trong đó $A$ nằm phía trên $B$.\n' +
      'Đường thẳng $AO$ cắt đường thẳng $x = -1$ tại $D$; tiếp tuyến của $(C)$ tại $B$ cắt trục $Ox$ tại $E$. Tìm giá trị nhỏ nhất của diện tích tứ giác $ABDE$ (không làm tròn các phép tính trung gian, làm tròn kết quả đến hàng phần trăm).',
    correctAnswer: '1,87',
    explanation:
      'Viết phương trình đường thẳng $AB$ qua $M(1; 0)$ dạng $x = my + 1$. Giao với $(C): y^2 = x$ cho $y^2 - my - 1 = 0$, nên $y_1 y_2 = -1$ (với $y_1 > 0 > y_2$).\n' +
      'Đặt $t = -y_2 > 0$, suy ra $B(t^2; -t)$ và $A\\left(\\dfrac{1}{t^2}; \\dfrac{1}{t}\\right)$.\n' +
      '• Đường thẳng $OA: y = tx$ cắt $x = -1$ tại $D(-1; -t)$.\n' +
      '• Tiếp tuyến của $(C)$ tại $B$ là $x + 2ty + t^2 = 0$, cắt $Ox$ tại $E(-t^2; 0)$.\n' +
      'Tứ giác $DBME$ có $\\overrightarrow{DB} = \\overrightarrow{EM} = (1 + t^2; 0)$ nên là hình bình hành với $S_{DBME} = t(1 + t^2)$, còn $S_{\\Delta AEM} = \\dfrac{1}{2}(1 + t^2) \\cdot \\dfrac{1}{t}$.\n' +
      'Suy ra $S_{ABDE} = S_{DBME} + S_{\\Delta AEM} = (1 + t^2)\\left(t + \\dfrac{1}{2t}\\right) = t^3 + \\dfrac{3}{2}t + \\dfrac{1}{2t} = f(t)$ ($t > 0$).\n' +
      'Đạo hàm $f\'(t) = 3t^2 + \\dfrac{3}{2} - \\dfrac{1}{2t^2} = 0 \\Leftrightarrow 6t^4 + 3t^2 - 1 = 0 \\Leftrightarrow t^2 = \\dfrac{\\sqrt{33} - 3}{12} \\Rightarrow t_0 = \\sqrt{\\dfrac{\\sqrt{33} - 3}{12}}$.\n' +
      'Giá trị nhỏ nhất của diện tích tứ giác $ABDE$ là $f(t_0) = \\dfrac{\\sqrt{63 + 11\\sqrt{33}}}{6} \\approx 1,87$.',
  },
];
