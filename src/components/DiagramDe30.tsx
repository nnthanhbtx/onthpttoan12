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

// Phần I - Câu 1: Bảng khảo sát cân nặng thùng táo
export const DiagramDe30TableP1Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de30/p1_q1.png"
    alt="Bảng khảo sát cân nặng thùng táo Câu 1 Phần I Đề 30"
    maxWidth="max-w-[600px]"
  />
);

// Phần I - Câu 2: Đồ thị hàm số bậc ba y = -x^3 + 3x + 1
export const DiagramDe30GraphP1Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de30/p1_q2.png"
    alt="Đồ thị hàm số bậc ba Câu 2 Phần I Đề 30"
    maxWidth="max-w-[270px]"
  />
);

// Phần I - Câu 7: Hình nón và hình khai triển mặt xung quanh
export const DiagramDe30ConeP1Q7: React.FC = () => (
  <DiagramImg
    src="/assets/de30/p1_q7.png"
    alt="Hình nón và hình khai triển mặt xung quanh Câu 7 Phần I Đề 30"
    maxWidth="max-w-[420px]"
  />
);

// Phần I - Câu 9: Bảng biến thiên hàm phân thức y = (ax + b)/(x + 1)
export const DiagramDe30BBTP1Q9: React.FC = () => (
  <DiagramImg
    src="/assets/de30/p1_q9.png"
    alt="Bảng biến thiên hàm phân thức Câu 9 Phần I Đề 30"
    maxWidth="max-w-[480px]"
  />
);

// Phần I - Câu 12: Hình Huyền đồ
export const DiagramDe30HuyenDoP1Q12: React.FC = () => (
  <DiagramImg
    src="/assets/de30/p1_q12.png"
    alt="Hình Huyền đồ Câu 12 Phần I Đề 30"
    maxWidth="max-w-[230px]"
  />
);

// Phần II - Câu 2: Khối ABCDEF trong không gian Oxyz
export const DiagramDe30SolidP2Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de30/p2_q2.png"
    alt="Khối ABCDEF trong không gian Oxyz Câu 2 Phần II Đề 30"
    maxWidth="max-w-[300px]"
  />
);

// Phần II - Câu 3: Khối cầu tam giác
export const DiagramDe30SpheresP2Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de30/p2_q3.png"
    alt="Khối cầu tam giác Câu 3 Phần II Đề 30"
    maxWidth="max-w-[240px]"
  />
);

// Phần III - Câu 3: Hai điểm P, Q chuyển động trên đường tròn
export const DiagramDe30CircleP3Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de30/p3_q3.png"
    alt="Hai điểm P, Q chuyển động cùng chiều trên đường tròn Câu 3 Phần III Đề 30"
    maxWidth="max-w-[230px]"
  />
);

// Phần III - Câu 4: Hình lập phương ABCD.A1B1C1D1 và tứ diện A1.PBD
export const DiagramDe30CubeP3Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de30/p3_q4.png"
    alt="Hình lập phương ABCD.A1B1C1D1 và tứ diện A1.PBD Câu 4 Phần III Đề 30"
    maxWidth="max-w-[270px]"
  />
);

// Phần III - Câu 5: Con nhện 8 chân mang tất và giày
export const DiagramDe30SpiderP3Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de30/p3_q5.png"
    alt="Con nhện 8 chân mang tất và giày Câu 5 Phần III Đề 30"
    maxWidth="max-w-[250px]"
  />
);

// Phần III - Câu 6: Bảng ô vuông 5x5 xếp 7 quân cờ
export const DiagramDe30GridP3Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de30/p3_q6.png"
    alt="Bảng ô vuông 5x5 minh họa xếp 7 quân cờ Câu 6 Phần III Đề 30"
    maxWidth="max-w-[240px]"
  />
);
