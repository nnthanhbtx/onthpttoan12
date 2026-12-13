import React from 'react';

const DiagramImg: React.FC<{ src: string; alt: string; maxWidth?: string }> = ({
  src,
  alt,
  maxWidth = 'max-w-[560px]',
}) => (
  <img
    src={src}
    alt={alt}
    className={`w-full ${maxWidth} mx-auto object-contain rounded-lg select-none bg-white`}
    loading="eager"
    decoding="async"
  />
);

// Phần I - Câu 1: Đồ thị hàm số y = (ax + b)/(cx + d) có tâm đối xứng (1; 1/2)
export const DiagramDe25GraphP1Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p1_q1.png"
    alt="Đồ thị hàm số phân thức Câu 1 Phần I Đề 25"
    maxWidth="max-w-[300px]"
  />
);

// Phần I - Câu 2: Bảng biến thiên hàm số bậc 2 trên bậc 1
export const DiagramDe25BBTP1Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p1_q2.png"
    alt="Bảng biến thiên Câu 2 Phần I Đề 25"
    maxWidth="max-w-[520px]"
  />
);

// Phần I - Câu 3: Bảng khảo sát thời gian tự học buổi tối của học sinh lớp 12A
export const DiagramDe25TableP1Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p1_q3.png"
    alt="Bảng khảo sát thời gian tự học lớp 12A Câu 3 Phần I Đề 25"
    maxWidth="max-w-[600px]"
  />
);

// Phần I - Câu 4: Đồ thị hàm số y = (ax + b)/(cx + d) cắt Ox tại (2; 0)
export const DiagramDe25GraphP1Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p1_q4.png"
    alt="Đồ thị hàm số phân thức Câu 4 Phần I Đề 25"
    maxWidth="max-w-[280px]"
  />
);

// Phần I - Câu 7: Hình hộp chữ nhật ABCD.A'B'C'D'
export const DiagramDe25BoxP1Q7: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p1_q7.png"
    alt="Hình hộp chữ nhật ABCD.A'B'C'D' Câu 7 Phần I Đề 25"
    maxWidth="max-w-[300px]"
  />
);

// Phần I - Câu 9: Đồ thị hàm số bậc ba y = ax^3 + bx^2 + cx + d
export const DiagramDe25GraphP1Q9: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p1_q9.png"
    alt="Đồ thị hàm số bậc ba Câu 9 Phần I Đề 25"
    maxWidth="max-w-[260px]"
  />
);

// Phần II - Câu 1: Đồ thị hàm số đạo hàm y = f'(x) của hàm bậc năm
export const DiagramDe25GraphP2Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p2_q1.png"
    alt="Đồ thị đạo hàm y = f'(x) Câu 1 Phần II Đề 25"
    maxWidth="max-w-[340px]"
  />
);

// Phần II - Câu 2: Khối chóp tứ giác đều S.ABCD trong hệ trục Oxyz
export const DiagramDe25PyramidP2Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p2_q2.png"
    alt="Khối chóp S.ABCD trong hệ trục Oxyz Câu 2 Phần II Đề 25"
    maxWidth="max-w-[380px]"
  />
);

// Phần II - Câu 3: Bảng khảo sát năng suất lúa của 25 thửa ruộng
export const DiagramDe25TableP2Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p2_q3.png"
    alt="Bảng khảo sát năng suất lúa Câu 3 Phần II Đề 25"
    maxWidth="max-w-[600px]"
  />
);

// Phần II - Câu 4: Bãi cỏ hình quạt OAB bán kính 60 m
export const DiagramDe25SectorP2Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p2_q4.png"
    alt="Bãi cỏ hình quạt OAB Câu 4 Phần II Đề 25"
    maxWidth="max-w-[300px]"
  />
);

// Phần III - Câu 1: Hình vuông ghép bởi bốn tam giác vuông bằng nhau và hình vuông nhỏ
export const DiagramDe25SquareP3Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p3_q1.png"
    alt="Hình vuông lớn ghép bởi bốn tam giác vuông và hình vuông nhỏ Câu 1 Phần III Đề 25"
    maxWidth="max-w-[250px]"
  />
);

// Phần III - Câu 2: Đo chiều cao tòa tháp OP từ ba điểm thẳng hàng A, B, C
export const DiagramDe25TowerP3Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p3_q2.png"
    alt="Đo chiều cao tòa tháp OP từ ba điểm A, B, C Câu 2 Phần III Đề 25"
    maxWidth="max-w-[320px]"
  />
);

// Phần III - Câu 3: Chuyển động vuông góc của thuyền trên hồ và ô tô trên cầu
export const DiagramDe25BoatCarP3Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p3_q3.png"
    alt="Minh họa thuyền trên hồ và ô tô trên cầu Câu 3 Phần III Đề 25"
    maxWidth="max-w-[340px]"
  />
);

// Phần III - Câu 5: Khung trang trí đa giác đều 12 cạnh A1...A12 với 12 bóng đèn
export const DiagramDe25PolygonP3Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p3_q5.png"
    alt="Đa giác đều 12 cạnh gắn bóng đèn màu đỏ và xanh Câu 5 Phần III Đề 25"
    maxWidth="max-w-[300px]"
  />
);

// Phần III - Câu 6: Đồ thị hàm số y = f(x) = x^3 + ax và y = g(x) = e^(-ax) với tam giác PAB
export const DiagramDe25CurvesP3Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de25/p3_q6.png"
    alt="Đồ thị hai hàm số f(x) và g(x) với tam giác PAB Câu 6 Phần III Đề 25"
    maxWidth="max-w-[400px]"
  />
);
