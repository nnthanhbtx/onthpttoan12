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

// Phần I - Câu 6: Bảng doanh thu bán hàng trong 20 ngày của một cửa hàng
export const DiagramDe22TableP1Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de22/p1_q6.png"
    alt="Bảng doanh thu bán hàng trong 20 ngày Câu 6 Phần I Đề 22"
    maxWidth="max-w-[580px]"
  />
);

// Phần II - Câu 2: Bảng thống kê thời gian tập thể dục buổi sáng tháng 9/2024 của An
export const DiagramDe22TableP2Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de22/p2_q2.png"
    alt="Bảng thống kê thời gian tập thể dục của An Câu 2 Phần II Đề 22"
    maxWidth="max-w-[580px]"
  />
);

// Phần II - Câu 3: Đồ chơi nửa khối cầu bán kính 3r khoét phần hình trụ bán kính r, chiều cao h
export const DiagramDe22HemisphereP2Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de22/p2_q3.png"
    alt="Đồ chơi nửa khối cầu khoét hình trụ Câu 3 Phần II Đề 22"
    maxWidth="max-w-[360px]"
  />
);

// Phần III - Câu 1: Tứ diện đều AOBC trong hệ trục Oxyz
export const DiagramDe22TetrahedronP3Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de22/p3_q1.png"
    alt="Tứ diện đều AOBC trong không gian Oxyz Câu 1 Phần III Đề 22"
    maxWidth="max-w-[300px]"
  />
);

// Phần III - Câu 4: Đồ thị đường chạy của tàu lượn siêu tốc
export const DiagramDe22RollercoasterP3Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de22/p3_q4.png"
    alt="Đồ thị đường chạy tàu lượn siêu tốc Câu 4 Phần III Đề 22"
    maxWidth="max-w-[420px]"
  />
);

// Phần III - Câu 5: Đa diện đối ngẫu hình lập phương và hình bát diện đều
export const DiagramDe22DualPolyP3Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de22/p3_q5.png"
    alt="Hình lập phương và hình bát diện đều đối ngẫu Câu 5 Phần III Đề 22"
    maxWidth="max-w-[320px]"
  />
);

// Phần III - Câu 6: Sơ đồ biểu diễn số tiền của B sau mỗi ván chơi
export const DiagramDe22MarkovP3Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de22/p3_q6.png"
    alt="Sơ đồ biểu diễn số tiền của B sau mỗi ván chơi Câu 6 Phần III Đề 22"
    maxWidth="max-w-[600px]"
  />
);
