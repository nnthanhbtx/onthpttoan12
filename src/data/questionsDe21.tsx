import { Question } from '../types';

export const QUESTIONS_DE21: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian $Oxyz$ cho $\\vec{a} = \\vec{i} - 2\\vec{j} + 3\\vec{k}$. Tọa độ của $\\vec{a}$ là',
    options: [
      { key: 'A', text: '$(1; -2; 3)$.' },
      { key: 'B', text: '$(3; -2; 1)$.' },
      { key: 'C', text: '$(-1; 2; 3)$.' },
      { key: 'D', text: '$(-1; 2; -3)$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Trong không gian $Oxyz$, một vectơ được biểu diễn qua các vectơ đơn vị $\\vec{a} = x\\vec{i} + y\\vec{j} + z\\vec{k}$ có tọa độ là $(x; y; z)$.\n' +
      'Với $\\vec{a} = 1\\vec{i} - 2\\vec{j} + 3\\vec{k}$, ta suy ra tọa độ của $\\vec{a}$ là $(1; -2; 3)$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Giá trị nhỏ nhất của hàm số $y = x^4 - 2x^2 + 3$ trên đoạn $[0; 2]$ bằng',
    options: [
      { key: 'A', text: '$2$.' },
      { key: 'B', text: '$-2$.' },
      { key: 'C', text: '$4$.' },
      { key: 'D', text: '$3$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ta có: $y\' = 4x^3 - 4x$. Khi đó $y\' = 0 \\Leftrightarrow 4x(x^2 - 1) = 0 \\Leftrightarrow x = 0$ hoặc $x = 1$ hoặc $x = -1$.\n' +
      'Trên đoạn $[0; 2]$, ta xét các giá trị $x = 0$, $x = 1$, $x = 2$:\n' +
      '$y(0) = 3$; $y(1) = 1 - 2 + 3 = 2$; $y(2) = 2^4 - 2 \\cdot 2^2 + 3 = 11$.\n' +
      'Vậy giá trị nhỏ nhất của hàm số trên đoạn $[0; 2]$ là $2$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (1; 2; -2)$ và $\\vec{v} = (2; -2; 3)$. Tọa độ của vectơ $\\vec{u} - \\vec{v}$ là',
    options: [
      { key: 'A', text: '$(-5; 4; -1)$.' },
      { key: 'B', text: '$(1; -4; 5)$.' },
      { key: 'C', text: '$(3; 0; 1)$.' },
      { key: 'D', text: '$(-1; 4; -5)$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Thực hiện trừ các tọa độ tương ứng của $\\vec{u}$ cho $\\vec{v}$:\n' +
      '$\\vec{u} - \\vec{v} = (1 - 2; 2 - (-2); -2 - 3) = (-1; 4; -5)$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho cấp số nhân $(u_n)$ có $u_2 = 2, u_3 = 6$. Khi đó số hạng thứ $4$ của cấp số nhân đó là:',
    options: [
      { key: 'A', text: '$u_4 = 18$.' },
      { key: 'B', text: '$u_4 = -18$.' },
      { key: 'C', text: '$u_4 = 72$.' },
      { key: 'D', text: '$u_4 = 12$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Công bội $q$ của cấp số nhân là $q = \\dfrac{u_3}{u_2} = \\dfrac{6}{2} = 3$.\n' +
      'Số hạng thứ $4$ của cấp số nhân là $u_4 = u_3 \\cdot q = 6 \\cdot 3 = 18$.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ xác định trên $\\mathbb{R} \\setminus \\{-1\\}$, liên tục trên mỗi khoảng xác định và có bảng biến thiên như hình:\n' +
      'Hỏi đồ thị hàm số có bao nhiêu đường tiệm cận ngang?',
    diagramType: 'DE21_BBT_P1_Q5',
    options: [
      { key: 'A', text: '$0$.' },
      { key: 'B', text: '$2$.' },
      { key: 'C', text: '$1$.' },
      { key: 'D', text: '$3$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Dựa vào bảng biến thiên, ta thấy $\\lim_{x \\to -\\infty} y = 2$ và $\\lim_{x \\to +\\infty} y = -1$.\n' +
      'Vậy đồ thị hàm số có hai đường tiệm cận ngang là $y = 2$ và $y = -1$.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText: 'Hàm số nào dưới đây có đồ thị là đường cong như hình vẽ',
    diagramType: 'DE21_GRAPH_P1_Q6',
    options: [
      { key: 'A', text: '$y = -x^4 + 3x + 1$.' },
      { key: 'B', text: '$y = x^3 - 3x + 1$.' },
      { key: 'C', text: '$y = -x^2 + 3x + 1$.' },
      { key: 'D', text: '$y = -x^3 + 3x + 1$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Đồ thị hàm số đã cho là đồ thị của hàm số bậc ba, có hai điểm cực trị và có nhánh phải đi xuống khi $x \\to +\\infty$, đi lên khi $x \\to -\\infty$, đồng thời cắt trục tung tại $(0; 1)$.\n' +
      'Do đó hệ số của $x^3$ phải âm, chọn đáp án D: $y = -x^3 + 3x + 1$.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Một phần đồ thị của hàm số $f(x)$ được cho như hình vẽ. Khi đó, công thức của $f(x)$ có thể là',
    diagramType: 'DE21_GRAPH_P1_Q7',
    options: [
      { key: 'A', text: '$x + \\sin\\pi x$.' },
      { key: 'B', text: '$x - \\sin\\pi x$.' },
      { key: 'C', text: '$-x + \\sin\\pi x$.' },
      { key: 'D', text: '$x\\sin\\pi x$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Từ đồ thị, ta thấy hàm số $y = f(x)$ là hàm số lẻ (đồ thị đối xứng qua gốc tọa độ $O$) và tại $x = 1$ thì $f(1) < 0$.\n' +
      '• Phương án A: tại $x = 1$, $1 + \\sin\\pi = 1 > 0$ (loại).\n' +
      '• Phương án B: tại $x = 1$, $1 - \\sin\\pi = 1 > 0$ (loại).\n' +
      '• Phương án D: $x\\sin\\pi x$ là hàm chẵn và tại $x = 1$ bằng $0$ (loại).\n' +
      '• Phương án C: $g(x) = -x + \\sin\\pi x$ là hàm lẻ và $g(1) = -1 + \\sin\\pi = -1 < 0$, phù hợp hoàn toàn với đồ thị.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho một khối chóp cụt có hai đáy đều là các hình thoi có một góc bằng $60^\\circ$. Độ dài cạnh của đáy trên và đáy dưới lần lượt là $2$ và $3$. Biết chiều cao của khối chóp cụt bằng $\\sqrt{3}$. Thể tích của khối chóp cụt bằng',
    options: [
      { key: 'A', text: '$\\dfrac{19}{12}$.' },
      { key: 'B', text: '$\\dfrac{19}{6}$.' },
      { key: 'C', text: '$\\dfrac{19}{4}$.' },
      { key: 'D', text: '$\\dfrac{19}{2}$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Diện tích đáy trên là $S_1 = 2^2 \\sin 60^\\circ = 2\\sqrt{3}$.\n' +
      'Diện tích đáy dưới là $S_2 = 3^2 \\sin 60^\\circ = \\dfrac{9\\sqrt{3}}{2}$.\n' +
      'Thể tích khối chóp cụt là:\n' +
      '$V = \\dfrac{1}{3}\\left(S_1 + \\sqrt{S_1 S_2} + S_2\\right)h = \\dfrac{1}{3}\\left(2\\sqrt{3} + 3\\sqrt{3} + \\dfrac{9\\sqrt{3}}{2}\\right)\\sqrt{3} = \\dfrac{1}{3} \\cdot \\dfrac{19\\sqrt{3}}{2} \\cdot \\sqrt{3} = \\dfrac{19}{2}$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong một điều kiện nhất định, thời gian cần thiết để một mô hình ngôn ngữ lớn trí tuệ nhân tạo huấn luyện lượng dữ liệu gồm $N$ đơn vị được cho bởi $T = k\\log_2 N$ (đơn vị: giờ), trong đó $k$ là một hằng số.\n' +
      'Biết rằng khi lượng dữ liệu huấn luyện $N$ tăng từ $10^6$ đơn vị lên $1,024 \\times 10^9$ đơn vị thì thời gian huấn luyện tăng thêm $20$ giờ. Khi lượng dữ liệu huấn luyện $N$ tăng từ $1,024 \\times 10^9$ đơn vị lên $4,096 \\times 10^9$ đơn vị thì thời gian huấn luyện tăng thêm',
    options: [
      { key: 'A', text: '$2$ giờ.' },
      { key: 'B', text: '$4$ giờ.' },
      { key: 'C', text: '$20$ giờ.' },
      { key: 'D', text: '$40$ giờ.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Khi lượng dữ liệu tăng từ $N_a$ lên $N_b$, thời gian tăng thêm là $\\Delta T = k\\log_2\\left(\\dfrac{N_b}{N_a}\\right)$.\n' +
      '• Khi $N$ tăng từ $10^6$ lên $1,024 \\times 10^9$: $\\Delta T_1 = k\\log_2\\left(\\dfrac{1,024 \\times 10^9}{10^6}\\right) = k\\log_2(1024) = 10k$.\n' +
      'Theo đề bài $10k = 20 \\Rightarrow k = 2$.\n' +
      '• Khi $N$ tăng từ $1,024 \\times 10^9$ lên $4,096 \\times 10^9$: $\\Delta T_2 = k\\log_2\\left(\\dfrac{4,096 \\times 10^9}{1,024 \\times 10^9}\\right) = k\\log_2 4 = 2k = 4$ (giờ).',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Chia $8$ nhân viên, trong đó có các nhân viên $A, B, C, D$, thành hai nhóm kỹ thuật I và II, mỗi nhóm gồm $4$ người. Yêu cầu $A, B$ cùng nhóm, còn $C, D$ khác nhóm. Số cách chia nhóm là',
    options: [
      { key: 'A', text: '$10$.' },
      { key: 'B', text: '$12$.' },
      { key: 'C', text: '$16$.' },
      { key: 'D', text: '$24$.' },
    ],
    correctAnswer: 'C',
    explanation:
      '• Bước 1: Chọn nhóm (nhóm I hoặc nhóm II) cho cặp $\\{A, B\\}$: có $2$ cách.\n' +
      '• Bước 2: Chọn $1$ trong $2$ người $\\{C, D\\}$ xếp cùng nhóm với $\\{A, B\\}$ (người còn lại sang nhóm kia): có $2$ cách.\n' +
      '• Bước 3: Chọn $1$ trong $4$ người còn lại để đủ $4$ người cho nhóm chứa $\\{A, B\\}$ (3 người còn lại vào nhóm kia): có $C_4^1 = 4$ cách.\n' +
      'Theo quy tắc nhân, tổng số cách chia nhóm là $2 \\times 2 \\times 4 = 16$ cách.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Bảng điểm bài kiểm tra môn Toán của lớp $10A$ được cho ở bảng sau:\n' +
      'Nhóm chứa trung vị của mẫu số liệu trên là?',
    diagramType: 'DE21_TABLE_P1_Q11',
    options: [
      { key: 'A', text: '$[6; 8)$.' },
      { key: 'B', text: '$[8; 10)$.' },
      { key: 'C', text: '$[4; 6)$.' },
      { key: 'D', text: '$[2; 4)$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Tổng số học sinh là $N = 0 + 2 + 10 + 18 + 10 = 40$, suy ra $\\dfrac{N}{2} = 20$.\n' +
      'Tần số tích lũy đến hết nhóm $[4; 6)$ là $0 + 2 + 10 = 12 < 20$, và đến hết nhóm $[6; 8)$ là $12 + 18 = 30 \\ge 20$.\n' +
      'Do đó nhóm chứa trung vị của mẫu số liệu là $[6; 8)$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Phương trình tiếp tuyến của đồ thị hàm số $y = 5x + 8\\ln x$ tại điểm $(1; 5)$ là',
    options: [
      { key: 'A', text: '$y = 3x + 2$.' },
      { key: 'B', text: '$y = 5x$.' },
      { key: 'C', text: '$y = 8x - 3$.' },
      { key: 'D', text: '$y = 13x - 8$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Ta có $y\' = 5 + \\dfrac{8}{x}$. Tại $x = 1$, hệ số góc tiếp tuyến là $y\'(1) = 5 + 8 = 13$.\n' +
      'Phương trình tiếp tuyến tại điểm $(1; 5)$ là $y - 5 = 13(x - 1) \\Leftrightarrow y = 13x - 8$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Thống kê điểm thi đánh giá năng lực của $120$ học sinh ở một trường THPT ở địa bàn thành phố Huế với thang điểm $100$ được cho ở bảng sau:',
    diagramType: 'DE21_TABLE_P2_Q1',
    statements: [
      {
        key: 'a',
        text: 'Khoảng biến thiên của mẫu số liệu ghép nhóm trên là $100$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Số học sinh đạt từ $60$ điểm trở lên là $38$ học sinh.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Số điểm trung bình của học sinh đạt được từ bảng số liệu trên là $54$ điểm.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Chọn ngẫu nhiên một học sinh từ $120$ học sinh trên, xác suất chọn được học sinh có điểm thuộc nhóm chứa trung vị là $\\dfrac{1}{8}$.',
        correct: true,
      },
    ],
    explanation:
      'a) Đúng: Khoảng biến thiên của mẫu số liệu trên là $100 - 0 = 100$.\n' +
      'b) Sai: Số học sinh đạt từ $60$ điểm trở lên thuộc hai nhóm $[60; 80)$ và $[80; 100)$, có $38 + 8 = 46$ học sinh.\n' +
      'c) Sai: Giá trị đại diện của các nhóm là $10, 30, 50, 70, 90$. Số trung bình là $\\bar{x} = \\dfrac{10\\cdot 25 + 30\\cdot 34 + 50\\cdot 15 + 70\\cdot 38 + 90\\cdot 8}{120} = \\dfrac{5400}{120} = 45 \\ne 54$.\n' +
      'd) Đúng: Cỡ mẫu $n = 120 \\Rightarrow \\dfrac{n}{2} = 60$. Tần số tích lũy đến nhóm $[20; 40)$ là $25 + 34 = 59 < 60$, đến nhóm $[40; 60)$ là $59 + 15 = 74 \\ge 60$. Vậy nhóm chứa trung vị là $[40; 60)$ có $15$ học sinh. Xác suất cần tìm là $\\dfrac{15}{120} = \\dfrac{1}{8}$.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trong không gian $Oxyz$ (đơn vị: m), mặt đất nằm ngang, trục $Oz$ trùng với trục của một cột quảng cáo. Một bảng quảng cáo hình chữ nhật có các đỉnh $A, B, E, D$, trong đó $A(5; -2; 11), E(-2; 5; 15)$, các cạnh $AD, BE$ thẳng đứng. Biết thêm $F(-2; -2; 15)$ như hình vẽ. Trên sân thể thao gần đó, mắt một đứa trẻ đặt tại $K(24; 15; 1)$ và điểm $G(4; -1; 11)$ thuộc phần bảng quảng cáo mà đứa trẻ nhìn thấy. Một quả bóng được đá theo quỹ đạo $R_t(32 - 8t; 5; -5t^2 + 6,5t + 0,3), t \\ge 0$, trong đó $t$ tính bằng giây. Bức tường nằm tại vị trí có hoành độ $x = 20$.',
    diagramType: 'DE21_BILLBOARD_P2_Q2',
    statements: [
      {
        key: 'a',
        text: 'Ta có $B(-2; 5; 11)$, $D(5; -2; 15)$ và diện tích bảng quảng cáo $ABED$ bằng $28\\sqrt{2}\\text{ m}^2$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Hai mặt quảng cáo chứa các cạnh $FD$ và $FE$ vuông góc với nhau.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Góc giữa tia nhìn $KG$ và phương ngang xấp xỉ $21,3^\\circ$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Quả bóng chạm bức tường trước khi chạm mặt đất.',
        correct: false,
      },
    ],
    explanation:
      'a) Đúng: Vì $AD, BE$ thẳng đứng và $ABED$ là hình chữ nhật nên $B(-2; 5; 11)$, $D(5; -2; 15)$. Ta có $\\overrightarrow{AB} = (-7; 7; 0)$, $\\overrightarrow{BE} = (0; 0; 4) \\Rightarrow AB = 7\\sqrt{2}, BE = 4 \\Rightarrow S_{ABED} = AB \\cdot BE = 28\\sqrt{2}\\text{ m}^2$.\n' +
      'b) Đúng: Ta có $\\overrightarrow{FD} = (7; 0; 0)$, $\\overrightarrow{FE} = (0; 7; 0)$ và $\\overrightarrow{FC} = (0; 0; -4)$. Vì $\\overrightarrow{FD} \\perp \\overrightarrow{FC}$, $\\overrightarrow{FE} \\perp \\overrightarrow{FC}$ và $\\overrightarrow{FD} \\cdot \\overrightarrow{FE} = 0$ nên hai mặt phẳng $(ACFD)$ và $(BCEF)$ vuông góc với nhau.\n' +
      'c) Đúng: Ta có $\\overrightarrow{KG} = (-20; -16; 10) \\Rightarrow KG = \\sqrt{20^2 + 16^2 + 10^2} = \\sqrt{756}$. Gọi $\\alpha$ là góc giữa tia nhìn $KG$ và phương ngang (mặt phẳng $Oxy$), ta có $\\sin\\alpha = \\dfrac{10}{\\sqrt{756}} \\Rightarrow \\alpha \\approx 21,3^\\circ$.\n' +
      'd) Sai: Quả bóng đến vị trí bức tường $x = 20$ khi $32 - 8t = 20 \\Leftrightarrow t = 1,5\\text{ s}$. Tại $t = 1,5$, độ cao bóng là $z = -5(1,5)^2 + 6,5(1,5) + 0,3 = -1,2 < 0$. Thực tế bóng chạm đất ($z = 0$) lúc $t \\approx 1,345\\text{ s} < 1,5\\text{ s}$, tức là chạm đất trước khi đến bức tường.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Trang trại nhà ông $A$ chuyên sản xuất các loại thực phẩm cho nhà hàng của ông $B$. Hai ông thỏa thuận rằng, hàng ngày ông $A$ cung cấp cho ông $B$ số lượng thực phẩm theo đơn đặt hàng của ông $B$ (tối đa $100\\text{ kg}$ thực phẩm). Nếu số lượng đặt hàng là $x\\text{ kg}$ thực phẩm thì giá bán cho mỗi kg được biểu diễn bởi công thức $P(x) = 30 - \\dfrac{1}{1000}x^2$ (ngàn đồng). Chi phí để ông $A$ sản xuất $x\\text{ kg}$ sản phẩm là $C(x) = 200 + 15x$ (ngàn đồng). Khi đó',
    statements: [
      {
        key: 'a',
        text: 'Chi phí sản xuất $100\\text{kg}$ thực phẩm là $350$ ngàn đồng',
        correct: false,
      },
      {
        key: 'b',
        text: 'Số tiền thu được khi bán $100\\text{kg}$ thực phẩm cho nhà hàng ông $B$ là $200$ ngàn đồng.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Lợi nhuận ông $A$ thu được khi bán $x\\text{kg}, x \\in (0; 100]$ thực phẩm cho ông $B$ là $L(x) = x \\cdot P(x) - C(x)$',
        correct: true,
      },
      {
        key: 'd',
        text: 'Lợi nhuận lớn nhất mà ông $A$ có được trong một ngày là $507$ ngàn đồng (làm tròn đến hàng đơn vị)',
        correct: true,
      },
    ],
    explanation:
      'a) Sai: Chi phí sản xuất $100\\text{ kg}$ là $C(100) = 200 + 15 \\cdot 100 = 1700$ ngàn đồng.\n' +
      'b) Sai: Số tiền thu được khi bán $100\\text{ kg}$ là $100 \\cdot P(100) = 100 \\cdot \\left(30 - \\dfrac{100^2}{1000}\\right) = 100 \\cdot 20 = 2000$ ngàn đồng.\n' +
      'c) Đúng: Doanh thu là $x \\cdot P(x)$ và chi phí là $C(x)$ nên lợi nhuận là $L(x) = x \\cdot P(x) - C(x)$.\n' +
      'd) Đúng: Ta có $L(x) = -\\dfrac{x^3}{1000} + 15x - 200$ với $x \\in (0; 100]$.\n' +
      '$L\'(x) = -\\dfrac{3x^2}{1000} + 15 = 0 \\Leftrightarrow x^2 = 5000 \\Leftrightarrow x = 50\\sqrt{2} \\in (0; 100]$.\n' +
      'Lập bảng biến thiên suy ra $\\max L(x) = L(50\\sqrt{2}) = 500\\sqrt{2} - 200 \\approx 507,1 \\approx 507$ ngàn đồng.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Cho hàm số $y = f(x) = \\dfrac{ax + b}{cx - 1}$ (với $a, b, c$ là các số thực) có đồ thị được cho ở hình',
    diagramType: 'DE21_GRAPH_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Đồ thị hàm số có một đường tiệm cận đứng $x = 1$ và một đường tiệm cận ngang $y = -1$',
        correct: true,
      },
      {
        key: 'b',
        text: 'Giá trị $a + 2b - 3c = 5$',
        correct: false,
      },
      {
        key: 'c',
        text: "Đạo hàm $f'(x) < 0$ với mọi số $x \\in \\mathbb{R} \\setminus \\{1\\}$",
        correct: true,
      },
      {
        key: 'd',
        text: '$M, N$ là hai điểm thuộc hai nhánh khác nhau của đồ thị khi đó $MN$ ngắn nhất bằng $\\sqrt{10}$',
        correct: false,
      },
    ],
    explanation:
      'a) Đúng: Dựa vào đồ thị, đường tiệm cận đứng là $x = 1$ và đường tiệm cận ngang là $y = -1$.\n' +
      'b) Sai: TCĐ $x = \\dfrac{1}{c} = 1 \\Rightarrow c = 1$. TCN $y = \\dfrac{a}{c} = -1 \\Rightarrow a = -1$. Đồ thị đi qua $(2; 0) \\Rightarrow \\dfrac{2(-1) + b}{2 - 1} = 0 \\Rightarrow b = 2$. Khi đó $a + 2b - 3c = -1 + 4 - 3 = 0 \\ne 5$.\n' +
      'c) Đúng: Hàm số là $f(x) = \\dfrac{-x + 2}{x - 1}$ có đạo hàm $f\'(x) = \\dfrac{-1}{(x - 1)^2} < 0$ với mọi $x \\in \\mathbb{R} \\setminus \\{1\\}$.\n' +
      'd) Sai: Áp dụng công thức $MN_{\\min} = 2\\sqrt{\\dfrac{2|ad - bc|}{c^2}}$ với $a = -1, b = 2, c = 1, d = -1$ (hoặc đặt $x_1 = 1 - m, x_2 = 1 + n$ với $m, n > 0$ rồi dùng bất đẳng thức Cô-si): $MN_{\\min} = 2\\sqrt{2} = \\sqrt{8} \\ne \\sqrt{10}$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Khảo sát thời gian sử dụng điện thoại trong một ngày của mỗi học sinh trong lớp học có $42$ học sinh thu được mẫu số liệu ghép nhóm sau:\n' +
      'Biết thời gian sử dụng điện thoại trung bình của lớp trên là $40$ phút. Hỏi lớp học trên có nhiều nhất bao nhiêu bạn có thời gian sử dụng điện thoại dưới mức trung bình của lớp?',
    diagramType: 'DE21_TABLE_P3_Q1',
    correctAnswer: '26',
    explanation:
      'Giá trị đại diện các nhóm là $10; 30; 50; 70; 90$.\n' +
      '• Tổng số học sinh: $7 + a + b + 6 + 3 = 42 \\Rightarrow a + b = 26$ (1).\n' +
      '• Thời gian trung bình: $\\dfrac{7\\cdot 10 + 30a + 50b + 6\\cdot 70 + 3\\cdot 90}{42} = 40 \\Rightarrow 30a + 50b = 920 \\Rightarrow 3a + 5b = 92$ (2).\n' +
      'Giải hệ (1) và (2) được $a = 19, b = 7$.\n' +
      'Số học sinh sử dụng điện thoại dưới mức trung bình $40$ phút thuộc hai nhóm $[0; 20)$ và $[20; 40)$ là $7 + a = 7 + 19 = 26$ (bạn).',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Như Hình, địa điểm $B$ nằm cách địa điểm $A$ $4\\text{ km}$ về phía chính Đông; địa điểm $C$ nằm cách $B$ $2\\text{ km}$ theo hướng Bắc lệch Đông $30^\\circ$. Với mọi điểm trên bờ sông $PQ$ (là một đường cong), khoảng cách từ điểm đó đến $A$ lớn hơn khoảng cách đến $B$ là $2\\text{ km}$.\n' +
      'Người ta dự định chọn một điểm $M$ trên bờ sông $PQ$ để xây bến, sau đó vận chuyển hàng hóa đến hai địa điểm $B$ và $C$. Biết chi phí xây dựng đường là $700$ triệu đồng trên mỗi kilômét.\n' +
      'Khi đó, tổng chi phí nhỏ nhất để xây dựng hai con đường từ $M$ đến $B$ và từ $M$ đến $C$ là ______ triệu đồng. (làm tròn đến hàng đơn vị hoặc nhập dạng chính xác $700(2\\sqrt{7}-2)$)',
    diagramType: 'DE21_RIVER_P3_Q2',
    correctAnswer: '2304',
    explanation:
      'Chọn hệ trục tọa độ vuông góc $Oxy$ với $O$ là trung điểm $AB$, tia $Ox$ hướng Đông, tia $Oy$ hướng Bắc.\n' +
      'Ta có $A(-2; 0)$, $B(2; 0)$. Hướng Bắc lệch Đông $30^\\circ$ tạo với tia $Ox$ góc $60^\\circ$, nên:\n' +
      '$x_C = 2 + 2\\cos 60^\\circ = 3$, $y_C = 0 + 2\\sin 60^\\circ = \\sqrt{3} \\Rightarrow C(3; \\sqrt{3})$.\n' +
      'Vì $MA - MB = 2 < AB = 4$, quỹ tích điểm $M$ là nhánh phải của hypebol $x^2 - \\dfrac{y^2}{3} = 1$.\n' +
      'Ta có $MB + MC = (MA - 2) + MC = MA + MC - 2 \\ge AC - 2$.\n' +
      'Độ dài $AC = \\sqrt{(3 - (-2))^2 + (\\sqrt{3} - 0)^2} = \\sqrt{25 + 3} = 2\\sqrt{7}$.\n' +
      'Dấu bằng xảy ra khi $M$ là giao điểm của đoạn $AC$ với nhánh phải hypebol.\n' +
      'Vậy tổng chi phí nhỏ nhất là $700(2\\sqrt{7} - 2) \\approx 2304$ triệu đồng.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Trong lăng trụ đứng tam giác đều $ABC.A_1B_1C_1$, tất cả các cạnh đều có độ dài bằng $2$. Gọi $M$ là trung điểm của $BC$. Lấy $A$ làm gốc tọa độ, thiết lập hệ trục tọa độ vuông góc trong không gian $Axyz$ như hình vẽ. Có bao nhiêu điểm $N$ thuộc cạnh $CC_1$ sao cho góc giữa hai đường thẳng $AB_1$ và $MN$ bằng $45^\\circ$',
    diagramType: 'DE21_PRISM_P3_Q3',
    correctAnswer: '0',
    explanation:
      'Vì tất cả các cạnh đều bằng $2$ nên $A(0; 0; 0)$, $C(0; 2; 0)$, $B(\\sqrt{3}; 1; 0)$, $B_1(\\sqrt{3}; 1; 2)$.\n' +
      'Trung điểm $M$ của $BC$ có tọa độ $M\\left(\\dfrac{\\sqrt{3}}{2}; \\dfrac{3}{2}; 0\\right)$.\n' +
      'Đặt $N(0; 2; m)$ với $0 \\le m \\le 2$. Khi đó $\\overrightarrow{AB_1} = (\\sqrt{3}; 1; 2)$ và $\\overrightarrow{MN} = \\left(-\\dfrac{\\sqrt{3}}{2}; \\dfrac{1}{2}; m\\right)$.\n' +
      'Ta có $|\\overrightarrow{AB_1}| = 2\\sqrt{2}$, $|\\overrightarrow{MN}| = \\sqrt{m^2 + 1}$ và $\\overrightarrow{AB_1} \\cdot \\overrightarrow{MN} = -\\dfrac{3}{2} + \\dfrac{1}{2} + 2m = 2m - 1$.\n' +
      'Góc giữa $AB_1$ và $MN$ bằng $45^\\circ \\Leftrightarrow \\dfrac{|2m - 1|}{2\\sqrt{2}\\sqrt{m^2 + 1}} = \\dfrac{\\sqrt{2}}{2} \\Leftrightarrow |2m - 1| = 2\\sqrt{m^2 + 1}$.\n' +
      'Bình phương hai vế: $4m^2 - 4m + 1 = 4m^2 + 4 \\Leftrightarrow m = -\\dfrac{3}{4}$ (không thỏa mãn $0 \\le m \\le 2$).\n' +
      'Vậy không có điểm $N$ nào trên cạnh $CC_1$ thỏa mãn yêu cầu (đáp án: $0$).',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Người ta bơm xăng vào bình xăng của một chiếc xe ô tô. Biết thể tích $V$ (lít) của xăng có trong bình tại thời điểm $t$ (phút) được cho bởi công thức $V(t) = \\dfrac{35}{4}(3t - t^2 + t^3) + 4$ với $0 \\le t \\le 1$. Gọi $V\'(t)$ là tốc độ bơm của xăng vào bình. Xác định thể tích (lít) của xăng trong bình tại thời điểm mà tốc độ bơm đạt nhỏ nhất (làm tròn đến hàng phần chục).',
    correctAnswer: '12,1',
    explanation:
      'Ta có $V\'(t) = \\dfrac{35}{4}(3 - 2t + 3t^2)$ và $V\'\'(t) = \\dfrac{35}{4}(-2 + 6t)$.\n' +
      'Giải $V\'\'(t) = 0 \\Leftrightarrow -2 + 6t = 0 \\Leftrightarrow t = \\dfrac{1}{3} \\in [0; 1]$.\n' +
      'So sánh: $V\'(0) = 26,25$; $V\'\\left(\\dfrac{1}{3}\\right) = \\dfrac{70}{3} \\approx 23,33$; $V\'(1) = 35$.\n' +
      'Vậy tốc độ bơm đạt nhỏ nhất tại $t = \\dfrac{1}{3}$.\n' +
      'Thể tích xăng trong bình lúc đó là: $V\\left(\\dfrac{1}{3}\\right) = \\dfrac{35}{4}\\left(1 - \\dfrac{1}{9} + \\dfrac{1}{27}\\right) + 4 = \\dfrac{1307}{108} \\approx 12,1$ (lít).',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Hình trên cho một tủ của tiệm cắt tóc gồm $5$ kệ, mỗi kệ có $9$ móc treo.\n' +
      '• Ban đầu, ở móc đầu tiên của mỗi kệ có treo một chiếc khăn.\n' +
      '• Những chiếc khăn vừa được giặt sẽ được treo thêm lên các móc ở các kệ.\n' +
      '• Tổng số khăn ở mỗi kệ đôi một khác nhau.\n' +
      '• Tổng số khăn ở mỗi kệ $1, 2$ và $3$ là một số chính phương; tổng số khăn ở mỗi kệ $4$ và $5$ không phải là số chính phương.\n' +
      '• Tổng số khăn treo trong tủ được yêu cầu là nhỏ nhất có thể.\n' +
      '• Trên mỗi móc phải treo ít nhất một chiếc khăn.\n' +
      'Theo đó, xác suất để một chiếc khăn được chọn trong số các khăn vừa giặt và đã treo được lấy từ kệ $1$, là kệ có số khăn ít nhất, bằng bao nhiêu?',
    diagramType: 'DE21_SHELF_P3_Q5',
    correctAnswer: '4/33',
    explanation:
      'Mỗi kệ có $9$ móc và trên mỗi móc phải treo ít nhất $1$ chiếc khăn nên tổng số khăn ở mỗi kệ $T_i \\ge 9$.\n' +
      'Để tổng số khăn nhỏ nhất và đôi một khác nhau:\n' +
      '• Kệ $1, 2, 3$ là số chính phương $\\ge 9$: chọn $3$ số nhỏ nhất là $\\{9; 16; 25\\}$.\n' +
      '• Kệ $4, 5$ không phải số chính phương $\\ge 9$: chọn $2$ số nhỏ nhất là $\\{10; 11\\}$.\n' +
      'Vì kệ $1$ có số khăn ít nhất nên $T_1 = 9$. Tổng số khăn trên cả $5$ kệ là $S = 9 + 10 + 11 + 16 + 25 = 71$ (chiếc).\n' +
      'Trừ đi $5$ chiếc khăn ban đầu (mỗi kệ $1$ chiếc), tổng số khăn vừa giặt là $N = 71 - 5 = 66$ (chiếc), trong đó số khăn vừa giặt ở kệ $1$ là $n_1 = 9 - 1 = 8$ (chiếc).\n' +
      'Xác suất cần tìm là $P = \\dfrac{8}{66} = \\dfrac{4}{33} \\approx 0,12$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu hỏi trả lời ngắn.',
    questionText:
      'Cho mặt cắt của một cây cầu qua thung lũng như hình vẽ, trong đó $AB \\parallel MN$, $OO\' \\perp MN$ và $O\' \\in AB$. Với điểm $D$ trên nhánh $AO$, nếu khoảng cách từ $D$ đến $MN$ và $OO\'$ lần lượt là $h_1$ và $a$ thì $h_1 = \\dfrac{1}{40}a^2$. Với điểm $F$ trên nhánh $BO$, nếu khoảng cách từ $F$ đến $MN$ và $OO\'$ lần lượt là $h_2$ và $b$ thì $h_2 = -\\dfrac{1}{800}b^3 + 6b$. Biết $O\'B = 40\\text{ m}$. Hai trụ cầu $CD, EF$ song song với $OO\'$, $CE = 80\\text{ m}$. Chi phí xây dựng mỗi mét trụ $EF$ là $k$ triệu đồng, mỗi mét trụ $CD$ là $\\dfrac{3}{2}k$ triệu đồng ($k > 0$). Tìm $O\'E$ để tổng chi phí xây dựng hai trụ cầu nhỏ nhất.',
    diagramType: 'DE21_BRIDGE_P3_Q6',
    correctAnswer: '20',
    explanation:
      'Chọn hệ trục $Oxy$ với gốc $O$, trục $Oy$ trùng $OO\'$. Vì $O\'B = 40$ nên độ cao của cầu $AB$ so với $MN$ là:\n' +
      '$H = -\\dfrac{1}{800}\\cdot 40^3 + 6\\cdot 40 = 160\\text{ (m)}$.\n' +
      'Đặt $x = O\'E$ với $0 < x < 40$. Khi đó:\n' +
      '• $EF = 160 - \\left(-\\dfrac{1}{800}x^3 + 6x\\right) = \\dfrac{1}{800}x^3 - 6x + 160$.\n' +
      '• Vì $CE = 80$ nên $O\'C = 80 - x$, suy ra $CD = 160 - \\dfrac{1}{40}(80 - x)^2 = -\\dfrac{1}{40}x^2 + 4x$.\n' +
      'Tổng chi phí xây dựng hai trụ cầu là:\n' +
      '$f(x) = k\\cdot EF + \\dfrac{3}{2}k\\cdot CD = k\\left(\\dfrac{1}{800}x^3 - \\dfrac{3}{80}x^2 + 160\\right)$ với $x \\in (0; 40)$.\n' +
      'Đạo hàm $f\'(x) = k\\left(\\dfrac{3}{800}x^2 - \\dfrac{3}{40}x\\right) = \\dfrac{3k}{800}x(x - 20) = 0 \\Leftrightarrow x = 20 \\in (0; 40)$.\n' +
      'Trên $(0; 20)$ có $f\'(x) < 0$, trên $(20; 40)$ có $f\'(x) > 0$, nên $f(x)$ đạt giá trị nhỏ nhất tại $x = 20$.\n' +
      'Vậy $O\'E = 20\\text{ (m)}$.',
  },
];
