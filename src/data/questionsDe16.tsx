import { Question } from '../types';

export const QUESTIONS_DE16: Question[] = [
  // ==================== PHẦN I ====================
  {
    id: 1,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Tìm giá trị lớn nhất của hàm số $y = \\dfrac{2x+3}{x-1}$ trên đoạn $[2; 4]$.',
    options: [
      { key: 'A', text: '$8$.' },
      { key: 'B', text: '$\\dfrac{9}{2}$.' },
      { key: 'C', text: '$7$.' },
      { key: 'D', text: '$\\dfrac{11}{3}$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Hàm số xác định và liên tục trên đoạn $[2; 4]$. Ta có: $y(2) = 7$; $y(4) = \\dfrac{11}{3}$.\n' +
      'Vì hàm số đã cho đơn điệu trên đoạn $[2; 4]$ nên giá trị lớn nhất của hàm số trên đoạn $[2; 4]$ là $7$.',
  },
  {
    id: 2,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho cấp số cộng $(u_n)$ có $u_1 = 2; u_5 = 14$. Tính $u_4$.',
    options: [
      { key: 'A', text: '$u_4 = 8$.' },
      { key: 'B', text: '$u_4 = 7$.' },
      { key: 'C', text: '$u_4 = 14$.' },
      { key: 'D', text: '$u_4 = 11$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Ta có $u_5 = u_1 + 4d \\Leftrightarrow 14 = 2 + 4d \\Leftrightarrow d = 3$.\n' +
      'Vậy $u_4 = u_1 + 3d = 2 + 3 \\cdot 3 = 11$.',
  },
  {
    id: 3,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hình lập phương $ABCD.A\'B\'C\'D\'$ có cạnh bằng $4$. Tính tích vô hướng $\\overrightarrow{AC\'} \\cdot \\overrightarrow{BC}$.',
    diagramType: 'DE16_CUBE_P1_Q3',
    options: [
      { key: 'A', text: '$8\\sqrt{3}$.' },
      { key: 'B', text: '$16\\sqrt{3}$.' },
      { key: 'C', text: '$16$.' },
      { key: 'D', text: '$0$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ta có:\n' +
      '$\\cos(\\overrightarrow{AC\'}, \\overrightarrow{BC}) = \\cos(\\overrightarrow{AC\'}, \\overrightarrow{AD}) = \\dfrac{AC\'^2 + AD^2 - DC\'^2}{2 \\cdot AC\' \\cdot AD} = \\dfrac{(4\\sqrt{3})^2 + 4^2 - (4\\sqrt{2})^2}{2 \\cdot 4\\sqrt{3} \\cdot 4} = \\dfrac{1}{\\sqrt{3}}$.\n' +
      '$\\overrightarrow{AC\'} \\cdot \\overrightarrow{BC} = AC\' \\cdot BC \\cdot \\cos(\\overrightarrow{AC\'}, \\overrightarrow{BC}) = 4\\sqrt{3} \\cdot 4 \\cdot \\dfrac{1}{\\sqrt{3}} = 16$.',
  },
  {
    id: 4,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong khai triển của biểu thức $(x^2 + x + 1)^5$, hệ số của $x^3$ bằng',
    options: [
      { key: 'A', text: '$20$.' },
      { key: 'B', text: '$30$.' },
      { key: 'C', text: '$25$.' },
      { key: 'D', text: '$40$.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Trong khai triển của $(x^2 + x + 1)^5$, các số hạng chứa $x^3$ được tạo thành theo hai trường hợp:\n' +
      '$C_5^3 x^3 \\cdot 1^2 + C_5^1 x^2 \\cdot C_4^1 x \\cdot 1^3 = 30x^3$.\n' +
      'Vậy hệ số của $x^3$ là $30$.',
  },
  {
    id: 5,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $f(x) = ax^3 + bx^2 + cx + d$ có đồ thị như hình sau đây.\nSố nghiệm dương của phương trình $2f(x) - 3 = 0$ là:',
    diagramType: 'DE16_GRAPH_P1_Q5',
    options: [
      { key: 'A', text: '$1$' },
      { key: 'B', text: '$0$' },
      { key: 'C', text: '$3$' },
      { key: 'D', text: '$2$' },
    ],
    correctAnswer: 'D',
    explanation:
      '$2f(x) - 3 = 0 \\Leftrightarrow 2f(x) = 3 \\Leftrightarrow f(x) = \\dfrac{3}{2} = 1,5$.\n' +
      'Dựa vào đồ thị, đường thẳng $y = 1,5$ cắt đồ thị tại $2$ điểm có hoành độ dương.\n' +
      'Vậy phương trình có $2$ nghiệm dương.',
  },
  {
    id: 6,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hình tứ diện $ABCD$. Gọi $M$ là trọng tâm tam giác $BCD$. Đường thẳng qua $M$ song song với $AB$ cắt mặt phẳng $(ACD)$ tại $N$. Tính tỉ số $\\dfrac{MN}{AB}$.',
    options: [
      { key: 'A', text: '$\\dfrac{3}{4}$' },
      { key: 'B', text: '$\\dfrac{2}{3}$' },
      { key: 'C', text: '$\\dfrac{1}{3}$' },
      { key: 'D', text: '$\\dfrac{1}{2}$' },
    ],
    correctAnswer: 'C',
    explanation:
      'Gọi $K$ là trung điểm của cạnh $CD$.\n' +
      'Vì $M$ là trọng tâm tam giác $BCD$, nên $M$ nằm trên đường trung tuyến $BK$ với $\\dfrac{BM}{BK} = \\dfrac{2}{3}$ và $\\dfrac{MK}{BK} = \\dfrac{1}{3}$.\n' +
      'Đường thẳng qua $M$ song song với $AB$ nằm trong mặt phẳng $(ABK)$.\n' +
      'Mặt phẳng $(ABK)$ cắt mặt phẳng $(ACD)$ theo giao tuyến là đường thẳng $AK$.\n' +
      'Do đó, điểm $N$ nằm trên cạnh $AK$. Trong tam giác $ABK$, có $MN \\parallel AB$, theo định lý Ta-lét:\n' +
      '$\\dfrac{MN}{AB} = \\dfrac{KM}{KB} = \\dfrac{1}{3}$.',
  },
  {
    id: 7,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho hàm số $y = f(x)$ có bảng biến thiên như sau\nGiá trị cực đại của hàm số $y = f(x)$ là',
    diagramType: 'DE16_BBT_P1_Q7',
    options: [
      { key: 'A', text: '$y = -3$.' },
      { key: 'B', text: '$y = -6$.' },
      { key: 'C', text: '$x = -7$.' },
      { key: 'D', text: '$x = -4$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dựa vào bảng biến thiên ta thấy giá trị cực đại của hàm số $y = f(x)$ là $y = -3$.',
  },
  {
    id: 8,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Hàm số $y = \\log_2(x^2 - 2x)$ nghịch biến trên khoảng',
    options: [
      { key: 'A', text: '$(-\\infty; 1)$.' },
      { key: 'B', text: '$(0; 1)$.' },
      { key: 'C', text: '$(-1; 0)$.' },
      { key: 'D', text: '$(2; +\\infty)$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Điều kiện xác định: $x^2 - 2x > 0 \\Leftrightarrow x \\in (-\\infty; 0) \\cup (2; +\\infty)$.\n' +
      'Khi đó $y\' = \\dfrac{2x - 2}{(x^2 - 2x)\\ln 2}$. Với $x \\in (-\\infty; 0)$ thì $y\' < 0$; với $x \\in (2; +\\infty)$ thì $y\' > 0$.\n' +
      'Dựa vào bảng biến thiên ta thấy hàm số nghịch biến trên $(-\\infty; 0)$, do đó nghịch biến trên $(-1; 0)$.',
  },
  {
    id: 9,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Đường tiệm cận xiên của đồ thị hàm số $y = x + 4 + \\dfrac{x-1}{x-2}$ là',
    options: [
      { key: 'A', text: '$y = x + 4$.' },
      { key: 'B', text: '$x = 2$.' },
      { key: 'C', text: '$y = x + 5$.' },
      { key: 'D', text: '$y = x + 3$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ta có $\\lim_{x \\to +\\infty} [f(x) - (x + 5)] = \\lim_{x \\to +\\infty} \\left(x + 4 + \\dfrac{x-1}{x-2} - (x + 5)\\right) = \\lim_{x \\to +\\infty} \\dfrac{1}{x-2} = 0$.\n' +
      '$\\lim_{x \\to -\\infty} [f(x) - (x + 5)] = \\lim_{x \\to -\\infty} \\left(x + 4 + \\dfrac{x-1}{x-2} - (x + 5)\\right) = \\lim_{x \\to -\\infty} \\dfrac{1}{x-2} = 0$.\n' +
      'Vậy đường thẳng $y = x + 5$ là tiệm cận xiên của đồ thị hàm số.',
  },
  {
    id: 10,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Cho mẫu số liệu ghép nhóm có bảng tần số như sau\nTính số trung vị của mẫu số liệu trên (làm tròn đến hàng phần mười).',
    diagramType: 'DE16_TABLE_P1_Q10',
    options: [
      { key: 'A', text: '$31,6$.' },
      { key: 'B', text: '$31,5$.' },
      { key: 'C', text: '$30,6$.' },
      { key: 'D', text: '$30,5$.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ta có: $n = 4 + 6 + 8 + 18 + 4 = 40$.\n' +
      'Nhóm chứa trung vị là $[31; 36)$.\n' +
      'Khi đó: $M_e = 31 + \\dfrac{20 - 4 - 6 - 8}{18} \\cdot 5 = 31,6$.',
  },
  {
    id: 11,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Nếu đường thẳng $y = kx$ là tiếp tuyến của đồ thị hàm số $y = \\log_3 x$ thì số thực $k$ bằng',
    options: [
      { key: 'A', text: '$e\\ln 3$.' },
      { key: 'B', text: '$e\\log_3 e$.' },
      { key: 'C', text: '$\\dfrac{1}{e}$.' },
      { key: 'D', text: '$\\dfrac{1}{e}\\log_3 e$.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Gọi tiếp điểm là $(x_0; \\log_3 x_0)$.\n' +
      'Từ $y = \\log_3 x$, ta có $y\' = \\dfrac{1}{x\\ln 3}$. Do đó $y\'(x_0) = \\dfrac{1}{x_0\\ln 3} = k$.\n' +
      'Vì tiếp điểm thuộc đường thẳng $y = kx$ nên $\\begin{cases} \\dfrac{1}{x_0\\ln 3} = k \\\\ kx_0 = \\log_3 x_0 \\end{cases} \\Rightarrow \\begin{cases} x_0 = e \\\\ k = \\dfrac{1}{e\\ln 3} \\end{cases}$.\n' +
      'Mà $\\dfrac{1}{\\ln 3} = \\log_3 e$, nên $k = \\dfrac{1}{e}\\log_3 e$.',
  },
  {
    id: 12,
    section: 'PART_I',
    sectionTitle: 'PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn.',
    questionText:
      'Trong tam giác $ABC$, các cạnh $a, b, c$ lần lượt đối diện với các góc $A, B, C$. Biết $S_{\\triangle ABC} = \\dfrac{c^2 - a^2 - b^2}{4}$, khi đó $C =$',
    options: [
      { key: 'A', text: '$\\dfrac{\\pi}{3}$.' },
      { key: 'B', text: '$\\dfrac{2\\pi}{3}$.' },
      { key: 'C', text: '$\\dfrac{3\\pi}{4}$.' },
      { key: 'D', text: '$\\dfrac{5\\pi}{6}$.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ta có $S_{\\triangle ABC} = \\dfrac{1}{2}ab\\sin C$. Theo giả thiết, $S_{\\triangle ABC} = \\dfrac{c^2 - a^2 - b^2}{4}$, nên $\\dfrac{c^2 - a^2 - b^2}{4} = \\dfrac{1}{2}ab\\sin C$.\n' +
      'Suy ra $c^2 = a^2 + b^2 + 2ab\\sin C$. Mặt khác, theo định lý cosin, $c^2 = a^2 + b^2 - 2ab\\cos C$.\n' +
      'Do đó $\\sin C = -\\cos C$, suy ra $\\tan C = -1$.\n' +
      'Vì $C \\in (0; \\pi)$ nên $C = \\dfrac{3\\pi}{4}$.',
  },

  // ==================== PHẦN II ====================
  {
    id: 13,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Điểm $P$ chuyển động trên một trục số. Biết đồ thị vận tốc $v(t)$ của điểm $P$ tại thời điểm $t$ như hình vẽ.',
    diagramType: 'DE16_GRAPH_P2_Q1',
    statements: [
      {
        key: 'a',
        text: 'Khi $t = 3$, độ lớn vận tốc của điểm $P$ bằng $2$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Khi $0 < t < 6$, điểm $P$ thay đổi hướng chuyển động hai lần.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Gia tốc của điểm $P$ tại $t = \\dfrac{3}{2}$ lớn hơn gia tốc của điểm $P$ tại $t = 4$.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Khi $t = 3$, điểm $P$ chuyển động theo chiều âm của trục số.',
        correct: true,
      },
    ],
    explanation:
      'a) **Đúng**. Khi $t = 3$, vì $v(3) = -2$ nên độ lớn vận tốc là $|-2| = 2$.\n' +
      'b) **Đúng**. Khi $0 < t < 6$, khi $t$ đi qua $2$, dấu của $v(t)$ đổi từ dương ($+$) sang âm ($-$); khi $t$ đi qua $4$, dấu của $v(t)$ đổi từ âm ($-$) sang dương ($+$) (tại $t = 5$ đồ thị tiếp xúc trục hoành nên $v(t)$ không đổi dấu). Do đó, khi $0 < t < 6$, điểm $P$ thay đổi hướng chuyển động hai lần.\n' +
      'c) **Sai**. Trên đồ thị vận tốc $v(t)$ đã cho, hệ số góc $v\'(t)$ của tiếp tuyến tại thời điểm $t$ chính là gia tốc tại thời điểm $t$. Tại $t = \\dfrac{3}{2}$, hệ số góc của tiếp tuyến thỏa mãn $v\'\\left(\\dfrac{3}{2}\\right) < 0$, còn tại $t = 4$, hệ số góc của tiếp tuyến thỏa mãn $v\'(4) > 0$. Do đó, gia tốc của điểm $P$ tại $t = \\dfrac{3}{2}$ nhỏ hơn gia tốc của điểm $P$ tại $t = 4$.\n' +
      'd) **Đúng**. Khi $t = 3$, ta có $v(3) = -2 < 0$. Do đó, tại thời điểm $t = 3$, điểm $P$ chuyển động theo chiều âm của trục số.',
  },
  {
    id: 14,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Hình vẽ là đồ thị của hàm số $f(x) = \\left\\lvert\\dfrac{1}{x} - 1\\right\\rvert$ $(x > 0)$.\nVới hai số thực $a, b$ thỏa mãn $0 < a < b$ và $f(a) = f(b)$. Khi đó',
    diagramType: 'DE16_GRAPH_P2_Q2',
    statements: [
      {
        key: 'a',
        text: '$0 < f(b) < 1$.',
        correct: true,
      },
      {
        key: 'b',
        text: '$\\dfrac{1}{3} < a < \\dfrac{2}{3}$.',
        correct: false,
      },
      {
        key: 'c',
        text: '$f(a)f(b) = -\\dfrac{(a-1)(b-1)}{ab}$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Tổng nghịch đảo của hai số $a$ và $b$ bằng $2$.',
        correct: true,
      },
    ],
    explanation:
      'a) **Đúng**. Với hai số thực $a, b$ thỏa mãn $0 < a < b$ và $f(a) = f(b)$, từ hình vẽ ta có $a < 1 < b$. Khi $x > 1$ thì $0 < f(x) < 1$, nên $0 < f(b) < 1$.\n' +
      'b) **Sai**. Vì $0 < a < 1 < b$ nên $f(a) = \\dfrac{1}{a} - 1$ và $f(b) = 1 - \\dfrac{1}{b}$. Từ $f(a) = f(b)$ ta có $\\dfrac{1}{a} - 1 = 1 - \\dfrac{1}{b} \\Rightarrow \\dfrac{1}{a} + \\dfrac{1}{b} = 2$. Vì $b > 1$ nên $0 < \\dfrac{1}{b} < 1 \\Rightarrow 1 < \\dfrac{1}{a} < 2 \\Rightarrow \\dfrac{1}{2} < a < 1$.\n' +
      'c) **Đúng**. $f(a) = \\dfrac{1-a}{a}$, $f(b) = \\dfrac{b-1}{b}$. Do đó $f(a)f(b) = \\dfrac{1-a}{a} \\cdot \\dfrac{b-1}{b} = -\\dfrac{(a-1)(b-1)}{ab}$.\n' +
      'd) **Đúng**. Từ giả thiết $f(a) = f(b)$, ta có phương trình: $\\dfrac{1}{a} - 1 = 1 - \\dfrac{1}{b} \\Leftrightarrow \\dfrac{1}{a} + \\dfrac{1}{b} = 2$.',
  },
  {
    id: 15,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Một nhóm $12$ bạn học sinh đặt mua $12$ vé kề nhau trong một hàng có $12$ ghế để xem phim. Tuy nhiên, đến hôm đi xem phim thì $3$ bạn bận đột xuất nên chỉ có $9$ bạn gồm $4$ bạn nam và $5$ bạn nữ đi xem phim. Nhân viên rạp chiếu phim sắp xếp ngẫu nhiên cho $9$ bạn vào $9$ trong $12$ ghế đã mua (mỗi bạn một ghế).',
    statements: [
      {
        key: 'a',
        text: 'Số cách sắp xếp $9$ bạn là $79833600$.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Xác suất để $9$ bạn ngồi cạnh nhau là $\\dfrac{1}{220}$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Xác suất để không có hai ghế trống cạnh nhau là $\\dfrac{6}{11}$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Xác suất để không có hai bạn nam nào ngồi cạnh nhau là $\\dfrac{14}{55}$.',
        correct: true,
      },
    ],
    explanation:
      'a) **Đúng**. Chọn $9$ ghế từ $12$ ghế và sắp xếp $9$ bạn vào đó: $A_{12}^9 = 79\\,833\\,600$.\n' +
      'b) **Sai**. Coi $9$ bạn là một khối thống nhất, khối này cùng với $3$ ghế trống tạo thành $4$ vị trí để sắp xếp. Số cách sắp xếp để $9$ bạn ngồi cạnh nhau là $4 \\times 9!$. Xác suất là $P = \\dfrac{4 \\times 9!}{A_{12}^9} = \\dfrac{1}{55}$.\n' +
      'c) **Đúng**. Có $9!$ cách xếp $9$ bạn thành một hàng ngang. Giữa $9$ bạn và $2$ đầu có tất cả $9 + 1 = 10$ khoảng trống. Chọn $3$ khoảng trống từ $10$ khoảng trống để đặt $3$ ghế trống có $C_{10}^3$ cách. Xác suất là $P = \\dfrac{9! \\times C_{10}^3}{A_{12}^9} = \\dfrac{6}{11}$.\n' +
      'd) **Đúng**. Xếp $5$ bạn nữ và $3$ ghế trống có $C_8^3 \\times 5! = 56 \\times 120 = 6\\,720$ cách. Khi đó $8$ vị trí ($5$ nữ và $3$ ghế trống) tạo ra $9$ khoảng trống, xếp $4$ bạn nam vào $9$ khoảng trống có $A_9^4 = 3\\,024$ cách. Xác suất là $P = \\dfrac{6\\,720 \\times 3\\,024}{79\\,833\\,600} = \\dfrac{14}{55}$.',
  },
  {
    id: 16,
    section: 'PART_II',
    sectionTitle: 'PHẦN II. Câu trắc nghiệm đúng sai.',
    questionText:
      'Như hình vẽ, cho hình lập phương $ABCD - A_1B_1C_1D_1$ có độ dài cạnh bằng $1$, điểm $P$ duy chuyển trên tam giác $B_1CD_1$ (kể cả biên) và $PC_1 = \\dfrac{\\sqrt{5}}{3}$. Khi đó:',
    diagramType: 'DE16_CUBE_P2_Q4',
    statements: [
      {
        key: 'a',
        text: 'Thể tích tứ diện $P - A_1BD$ bằng $\\dfrac{1}{6}$.',
        correct: true,
      },
      {
        key: 'b',
        text: '$PA = \\dfrac{\\sqrt{10}}{3}$.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Độ dài quỹ tích của điểm $P$ bằng $\\dfrac{\\sqrt{2}}{3}\\pi$.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Giá trị lớn nhất của $\\overrightarrow{PA} \\cdot \\overrightarrow{PC}$ bằng $\\dfrac{5}{9}$.',
        correct: true,
      },
    ],
    explanation:
      'a) **Đúng**. Trong hình lập phương, dễ chứng minh $AC_1 \\perp (B_1CD_1)$, $(B_1CD_1) \\parallel (A_1BD)$ và khoảng cách giữa hai mặt phẳng bằng $\\dfrac{1}{3}AC_1 = \\dfrac{\\sqrt{3}}{3}$. Mặt khác $S_{\\triangle A_1BD} = \\dfrac{\\sqrt{3}}{2}$, nên thể tích tứ diện $P - A_1BD$ là $V_{P-A_1BD} = \\dfrac{1}{3} S_{\\triangle A_1BD} \\cdot \\dfrac{\\sqrt{3}}{3} = \\dfrac{1}{3} \\cdot \\dfrac{\\sqrt{3}}{2} \\cdot \\dfrac{\\sqrt{3}}{3} = \\dfrac{1}{6}$.\n' +
      'b) **Sai**. Gọi $O_1$ là tâm của tam giác $B_1CD_1$. Khi đó $O_1C_1 = \\dfrac{\\sqrt{3}}{3}$, $AO_1 = \\dfrac{2\\sqrt{3}}{3}$. Suy ra $PO_1 = \\sqrt{PC_1^2 - O_1C_1^2} = \\dfrac{\\sqrt{2}}{3}$, $PA = \\sqrt{AO_1^2 + PO_1^2} = \\dfrac{\\sqrt{14}}{3}$.\n' +
      'c) **Đúng**. Quỹ tích của điểm $P$ là một phần của đường tròn tâm $O_1$, bán kính $\\dfrac{\\sqrt{2}}{3}$, gồm ba cung nằm trong tam giác $B_1CD_1$ có tổng số đo bằng $180^\\circ$. Tổng độ dài ba cung bằng một nửa chu vi đường tròn tâm $O_1$, tức là $\\dfrac{1}{2} \\cdot 2\\pi \\cdot \\dfrac{\\sqrt{2}}{3} = \\dfrac{\\sqrt{2}}{3}\\pi$.\n' +
      'd) **Đúng**. Thiết lập hệ trục tọa độ vuông góc trong không gian với $A(0;0;0)$, $C(1;1;0)$, khi điểm $P$ ở vị trí $P_1\\left(\\dfrac{2}{3}; \\dfrac{1}{3}; 1\\right)$ hoặc $P_2\\left(\\dfrac{1}{3}; \\dfrac{2}{3}; 1\\right)$ thì $\\overrightarrow{PA} \\cdot \\overrightarrow{PC}$ đạt giá trị lớn nhất bằng $\\left(-\\dfrac{2}{3}\\right)\\left(\\dfrac{1}{3}\\right) + \\left(-\\dfrac{1}{3}\\right)\\left(\\dfrac{2}{3}\\right) + (-1)(-1) = \\dfrac{5}{9}$.',
  },

  // ==================== PHẦN III ====================
  {
    id: 17,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Như hình vẽ, trên một mảnh đất hình chữ nhật có chiều rộng $20\\text{ m}$, chiều dài $30\\text{ m}$, người ta làm hai con đường vuông góc với nhau, mỗi con đường có bề rộng $x\\text{ m}$, đồng thời tại khu vực trung tâm trồng hoa tạo thành bốn tam giác vuông cân có $AB = CD = EF = GH = \\sqrt{2}x\\text{ m}$.\nBiết diện tích phần đất không tính đường đi và khu trồng hoa lớn hơn hoặc bằng $325\\text{ m}^2$. Tìm giá trị lớn nhất của $x$.',
    diagramType: 'DE16_LAND_P3_Q1',
    correctAnswer: '5',
    explanation:
      'Diện tích toàn bộ mảnh đất là $20 \\cdot 30 = 600\\text{ m}^2$.\n' +
      'Vì $AB = CD = EF = GH = \\sqrt{2}x\\text{ m}$ nên độ dài hai cạnh góc vuông của mỗi tam giác vuông cân là $x\\text{ m}$.\n' +
      'Do đó, diện tích phần đường đi và khu trồng hoa là $20x + 30x - x^2 + 4 \\cdot \\dfrac{1}{2}x^2 = x^2 + 50x\\text{ m}^2$.\n' +
      'Vì diện tích phần đất không tính đường đi và khu trồng hoa lớn hơn hoặc bằng $325\\text{ m}^2$ nên:\n' +
      '$600 - (x^2 + 50x) \\ge 325 \\Leftrightarrow x^2 + 50x - 275 \\le 0 \\Leftrightarrow (x + 55)(x - 5) \\le 0 \\Leftrightarrow -55 \\le x \\le 5$.\n' +
      'Vì $x > 0$ nên $0 < x \\le 5$. Vậy giá trị lớn nhất của $x$ là $5$.',
  },
  {
    id: 18,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Trong không gian tọa độ, cho ba điểm $A(3; 4; 5)$, $B(4; 8; 6)$, $C(5; 3; 7)$. Với điểm $P$ thuộc mặt phẳng $Oxy$, giá trị nhỏ nhất của $\\left\\lvert \\dfrac{\\overrightarrow{PA} + \\overrightarrow{PB} + \\overrightarrow{PC}}{3} \\right\\rvert$ bằng bao nhiêu?',
    correctAnswer: '6',
    explanation:
      'Trọng tâm $G$ của tam giác $ABC$ là $G(4; 5; 6)$. Ta có $\\left\\lvert \\dfrac{\\overrightarrow{PA} + \\overrightarrow{PB} + \\overrightarrow{PC}}{3} \\right\\rvert = |\\overrightarrow{PG}|$.\n' +
      'Để $|\\overrightarrow{PG}|$ đạt giá trị nhỏ nhất thì $P$ phải là chân đường vuông góc kẻ từ $G$ xuống mặt phẳng $Oxy$.\n' +
      'Do đó $P(4; 5; 0)$, và giá trị nhỏ nhất của $|\\overrightarrow{PG}|$ là $6$.',
  },
  {
    id: 19,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Như hình vẽ, trong tứ diện $O.ABC$, tam giác $OBC$ là tam giác đều có cạnh bằng $6$ và tam giác $ABC$ là tam giác cân có $AB = AC = 2\\sqrt{3}$.\nBiết cạnh $OA$ vuông góc với hai cạnh $AB, AC$. Diện tích hình chiếu vuông góc của hình tròn nội tiếp tam giác $OBC$ lên mặt phẳng $(ABC)$ bằng bao nhiêu?',
    diagramType: 'DE16_TETRAHEDRON_P3_Q3',
    correctAnswer: '3.14',
    explanation:
      'Vì tam giác $ABC$ cân tại $A$ và $AB = AC = 2\\sqrt{3}$, gọi $H$ là chân đường vuông góc kẻ từ $A$ xuống cạnh $BC$ thì $H$ là trung điểm của $BC$.\n' +
      'Vì $BC = 6$ nên $BH = 3$. Trong tam giác vuông $ABH$: $AH = \\sqrt{(2\\sqrt{3})^2 - 3^2} = \\sqrt{3}$.\n' +
      'Mặt khác, $OH$ là đường cao của tam giác đều $OBC$ cạnh $6$ nên $OH = \\dfrac{\\sqrt{3}}{2} \\cdot 6 = 3\\sqrt{3}$.\n' +
      'Vì $AB \\perp OA, AC \\perp OA$ nên $OA \\perp (ABC) \\Rightarrow OA \\perp AH$.\n' +
      'Gọi $\\theta$ là góc giữa hai mặt phẳng $(OBC)$ và $(ABC)$. Vì tam giác $OAH$ vuông tại $A$ nên $\\cos\\theta = \\dfrac{AH}{OH} = \\dfrac{\\sqrt{3}}{3\\sqrt{3}} = \\dfrac{1}{3}$.\n' +
      'Bán kính đường tròn nội tiếp tam giác đều $OBC$ là $r = \\sqrt{3}$, diện tích hình tròn nội tiếp tam giác $OBC$ là $\\pi(\\sqrt{3})^2 = 3\\pi$.\n' +
      'Do đó, diện tích hình chiếu vuông góc của hình tròn nội tiếp lên mặt phẳng $(ABC)$ là $3\\pi\\cos\\theta = 3\\pi \\cdot \\dfrac{1}{3} = \\pi \\approx 3,14$.',
  },
  {
    id: 20,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Một doanh nghiệp sản xuất đồ gỗ nội thất cần mỗi ngày $5$ khối gỗ để làm các sản phẩm nội thất. Chi phí một lần vận chuyển gỗ từ cơ sở cung cấp gỗ đến nơi sản xuất của doanh nghiệp là $8$ triệu đồng, chi phí lưu kho tại doanh nghiệp của $1$ khối gỗ là $200$ ngàn đồng trên $1$ ngày. Mỗi lần vận chuyển, gỗ sẽ được đưa đến đầu ngày làm việc và lượng gỗ được vận chuyển vừa đủ cho doanh nghiệp sử dụng từ ngày hôm đó cho đến lần vận chuyển tiếp theo. Giả sử lượng gỗ được sử dụng đều theo thời gian trong mỗi chu kì, nên lượng gỗ lưu kho trung bình bằng một nửa lượng gỗ được nhập vào đầu chu kì. Hỏi doanh nghiệp cần vận chuyển gỗ mấy ngày một lần để chi phí trung bình trong một ngày là nhỏ nhất?',
    correctAnswer: '4',
    explanation:
      'Giả sử nguyên liệu được giao sau mỗi $x$ ngày ($x > 0$). Doanh nghiệp phải cung cấp $5x$ đơn vị nguyên liệu gỗ cho mỗi lần vận chuyển.\n' +
      'Lượng nguyên liệu cần được lưu trữ trung bình mỗi ngày là $\\dfrac{5x}{2}$.\n' +
      'Chi phí lưu trữ nguyên liệu trong $x$ ngày của chu kì sản xuất là $200 \\cdot \\dfrac{5x}{2} \\cdot x = 500x^2$ ngàn đồng.\n' +
      'Tổng chi phí cho mỗi chu kì sản xuất là $C(x) = 8000 + 500x^2$ ngàn đồng.\n' +
      'Hàm chi phí trung bình hằng ngày trong một chu kì sản xuất là $c(x) = \\dfrac{C(x)}{x} = \\dfrac{8000}{x} + 500x$.\n' +
      'Ta có $c\'(x) = -\\dfrac{8000}{x^2} + 500 = 0 \\Leftrightarrow x = 4$ (vì $x > 0$).\n' +
      'Vậy doanh nghiệp nên đặt giao nguyên liệu sau $4$ ngày một lần.',
  },
  {
    id: 21,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Có $8$ người $A, B, C, D, E, F, G, H$ tham gia một cuộc thi chạy. Kết quả cuộc thi thỏa mãn các điều kiện sau.\n' +
      '(1) $B$ về đích trước $D$ và $D$ về đích trước $F$.\n' +
      '(2) $C$ về đích trước $A, G, H$.\n' +
      '(3) Không có trường hợp hai người về đích cùng lúc.\n' +
      'Hãy tính số trường hợp có thể xảy ra đối với thứ tự về đích của $8$ người.',
    correctAnswer: '1680',
    explanation:
      'Theo điều kiện (1), thứ tự của $B, D, F$ đã được xác định nên coi cả $B, D, F$ là $3$ chữ $X$ giống nhau.\n' +
      'Theo điều kiện (2), vị trí đứng đầu của $C$ so với $A, G, H$ đã được xác định nên coi $A, C, G, H$ là $4$ chữ $Y$ giống nhau.\n' +
      'Số cách sắp xếp $8$ chữ cái $X, X, X, Y, Y, Y, Y, E$ thành một hàng là $\\dfrac{8!}{3!4!} = 280$.\n' +
      'Với mỗi trường hợp, số cách sắp xếp $A, G, H$ vào ba vị trí của chữ $Y$ thứ hai, thứ ba, thứ tư là $3! = 6$.\n' +
      'Do đó, số trường hợp cần tìm là $280 \\cdot 6 = 1680$.',
  },
  {
    id: 22,
    section: 'PART_III',
    sectionTitle: 'PHẦN III. Câu trắc nghiệm trả lời ngắn.',
    questionText:
      'Từ điểm $A$ di động trên đồ thị hàm số $y = \\dfrac{1}{x}$ trong góc phần tư thứ nhất, kẻ các đường thẳng song song với trục $Ox$ và trục $Oy$, lần lượt cắt đồ thị hàm số $y = \\dfrac{k}{x}$, với $k > 1$, tại các điểm $B, C$.\nGọi $d$ là đường thẳng $BC$. Biết rằng khi $A$ di động, khoảng cách từ gốc tọa độ $O$ đến đường thẳng $d$ đạt giá trị lớn nhất bằng $5\\sqrt{2}$. Giá trị nhỏ nhất của chu vi tam giác $ABC$ là bao nhiêu?',
    diagramType: 'DE16_HYPERBOLA_P3_Q6',
    correctAnswer: '27.3',
    explanation:
      'Giả sử $A\\left(a; \\dfrac{1}{a}\\right)$ với $a > 0$. Khi đó $B\\left(ka; \\dfrac{1}{a}\\right)$, $C\\left(a; \\dfrac{k}{a}\\right)$.\n' +
      'Phương trình đường thẳng $BC$ là $x + a^2y = a(k + 1)$.\n' +
      'Khoảng cách từ $O$ đến đường thẳng $BC$ là $d(O, BC) = \\dfrac{a(k + 1)}{\\sqrt{1 + a^4}} = \\dfrac{k + 1}{\\sqrt{a^2 + \\dfrac{1}{a^2}}} \\le \\dfrac{k + 1}{\\sqrt{2}}$.\n' +
      'Dấu bằng xảy ra khi $a = 1$. Theo giả thiết, $\\dfrac{k + 1}{\\sqrt{2}} = 5\\sqrt{2} \\Rightarrow k = 9$.\n' +
      'Ta có $AB = 8a$, $AC = \\dfrac{8}{a}$, $BC = 8\\sqrt{a^2 + \\dfrac{1}{a^2}}$.\n' +
      'Chu vi tam giác $ABC$ là $P = 8\\left(a + \\dfrac{1}{a} + \\sqrt{a^2 + \\dfrac{1}{a^2}}\\right) \\ge 8(2 + \\sqrt{2}) = 16 + 8\\sqrt{2} \\approx 27,3$ (khi $a = 1$).',
  },
];
