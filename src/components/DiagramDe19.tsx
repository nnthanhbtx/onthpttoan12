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

// Phần I - Câu 6: Bảng kết quả thi thử môn Toán lớp 12A và 12B
export const DiagramDe19TableP1Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de19/p1_q6.png"
    alt="Bảng kết quả thi thử môn Toán lớp 12A và 12B Câu 6 Phần I Đề 19"
    maxWidth="max-w-[560px]"
  />
);

// Phần I - Câu 7: Hình hộp ABCD.A'B'C'D'
export const DiagramDe19BoxP1Q7: React.FC = () => (
  <DiagramImg
    src="/assets/de19/p1_q7.png"
    alt="Hình hộp ABCD.A'B'C'D' Câu 7 Phần I Đề 19"
    maxWidth="max-w-[300px]"
  />
);

// Phần I - Câu 11: Parabol y^2 = 8x với 3 điểm A, B, C, trọng tâm G và tiêu điểm F
export const DiagramDe19ParabolaP1Q11: React.FC = () => (
  <DiagramImg
    src="/assets/de19/p1_q11.png"
    alt="Parabol y^2 = 8x Câu 11 Phần I Đề 19"
    maxWidth="max-w-[310px]"
  />
);

// Phần II - Câu 3: Bảng điểm trung bình cuối năm lớp 11A và 11B
export const DiagramDe19TableP2Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de19/p2_q3.png"
    alt="Bảng thống kê điểm trung bình lớp 11A và 11B Câu 3 Phần II Đề 19"
    maxWidth="max-w-[600px]"
  />
);

// Phần II - Câu 4: Lăng trụ đứng tứ giác ABCD.A1B1C1D1 với P và Q
export const DiagramDe19PrismP2Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de19/p2_q4.png"
    alt="Lăng trụ đứng tứ giác ABCD.A1B1C1D1 Câu 4 Phần II Đề 19"
    maxWidth="max-w-[300px]"
  />
);

// Phần III - Câu 2: Hai điểm P, Q chuyển động trên Ox, Oy và giao điểm R trên y = 2x
export const DiagramDe19MotionP3Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de19/p3_q2.png"
    alt="Hình chuyển động của P, Q, R Câu 2 Phần III Đề 19"
    maxWidth="max-w-[320px]"
  />
);

// Phần III - Câu 4: Bình đựng dầu hình trụ có vòi nghiêng 30 độ
export const DiagramDe19OilCanP3Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de19/p3_q4.png"
    alt="Bình đựng dầu Câu 4 Phần III Đề 19"
    maxWidth="max-w-[440px]"
  />
);

// Phần III - Câu 5: Hình gồm một tam giác đều và ba hình vuông
export const DiagramDe19PolygonsP3Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de19/p3_q5.png"
    alt="Một tam giác đều và ba hình vuông Câu 5 Phần III Đề 19"
    maxWidth="max-w-[360px]"
  />
);

// Phần III - Câu 6: Sơ đồ tam giác ABC có trọng tâm O và trung điểm M, N, P
export const DiagramDe19TriangleP3Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de19/p3_q6.png"
    alt="Sơ đồ tam giác ABC Câu 6 Phần III Đề 19"
    maxWidth="max-w-[300px]"
  />
);
