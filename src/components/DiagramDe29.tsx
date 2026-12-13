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

// Phần I - Câu 1: Hình hộp ABCD.A'B'C'D'
export const DiagramDe29BoxP1Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de29/p1_q1.png"
    alt="Hình hộp ABCD.A'B'C'D' Câu 1 Phần I Đề 29"
    maxWidth="max-w-[300px]"
  />
);

// Phần I - Câu 3: Đồ thị hàm phân thức có đường tiệm cận xiên
export const DiagramDe29GraphP1Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de29/p1_q3.png"
    alt="Đồ thị hàm phân thức có tiệm cận xiên Câu 3 Phần I Đề 29"
    maxWidth="max-w-[300px]"
  />
);

// Phần I - Câu 4: Đồ thị hàm số bậc ba y = f(x)
export const DiagramDe29GraphP1Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de29/p1_q4.png"
    alt="Đồ thị hàm số bậc ba Câu 4 Phần I Đề 29"
    maxWidth="max-w-[300px]"
  />
);

// Phần I - Câu 6: Bảng biến thiên hàm số bậc ba
export const DiagramDe29BBTP1Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de29/p1_q6.png"
    alt="Bảng biến thiên hàm số bậc ba Câu 6 Phần I Đề 29"
    maxWidth="max-w-[460px]"
  />
);

// Phần I - Câu 8: Bảng thống kê thời gian sử dụng mạng xã hội của lớp 10A1
export const DiagramDe29TableP1Q8: React.FC = () => (
  <DiagramImg
    src="/assets/de29/p1_q8.png"
    alt="Bảng thống kê thời gian sử dụng mạng xã hội Câu 8 Phần I Đề 29"
    maxWidth="max-w-[580px]"
  />
);

// Phần I - Câu 11: Quy luật đếm ngón trên bàn tay trái
export const DiagramDe29HandP1Q11: React.FC = () => (
  <DiagramImg
    src="/assets/de29/p1_q11.png"
    alt="Hình bàn tay trái đếm ngón Câu 11 Phần I Đề 29"
    maxWidth="max-w-[300px]"
  />
);

// Phần II - Câu 1: Khối lập phương ABCDEFGH trong hệ trục tọa độ Oxyz
export const DiagramDe29CubeP2Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de29/p2_q1.png"
    alt="Khối lập phương ABCDEFGH trong không gian Oxyz Câu 1 Phần II Đề 29"
    maxWidth="max-w-[310px]"
  />
);

// Phần II - Câu 3: Bảng thống kê điểm kiểm tra khảo sát môn Toán lớp 12A
export const DiagramDe29TableP2Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de29/p2_q3.png"
    alt="Bảng thống kê điểm kiểm tra môn Toán lớp 12A Câu 3 Phần II Đề 29"
    maxWidth="max-w-[560px]"
  />
);

// Phần II - Câu 4: Ba đường cong C1, C2, C3 trong góc phần tư thứ nhất
export const DiagramDe29CurvesP2Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de29/p2_q4.png"
    alt="Ba đường cong C1, C2, C3 trong góc phần tư thứ nhất Câu 4 Phần II Đề 29"
    maxWidth="max-w-[340px]"
  />
);

// Phần III - Câu 2: Mô hình hình lập phương ABCD.A1B1C1D1 và dàn đèn MN
export const DiagramDe29CubeP3Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de29/p3_q2.png"
    alt="Hình lập phương ABCD.A1B1C1D1 và dàn đèn MN Câu 2 Phần III Đề 29"
    maxWidth="max-w-[310px]"
  />
);
