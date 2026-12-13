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

// Phần I - Câu 2: Đồ thị hàm số y = (ax + 2)/(x + c)
export const DiagramDe23GraphP1Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de23/p1_q2.png"
    alt="Đồ thị hàm số phân thức Câu 2 Phần I Đề 23"
    maxWidth="max-w-[340px]"
  />
);

// Phần I - Câu 3: Hình hộp ABCD.A'B'C'D'
export const DiagramDe23BoxP1Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de23/p1_q3.png"
    alt="Hình hộp ABCD.A'B'C'D' Câu 3 Phần I Đề 23"
    maxWidth="max-w-[260px]"
  />
);

// Phần I - Câu 7: Bảng thống kê đường kính thân gỗ cây xoan đào 6 năm tuổi
export const DiagramDe23TableP1Q7: React.FC = () => (
  <DiagramImg
    src="/assets/de23/p1_q7.png"
    alt="Bảng thống kê đường kính thân gỗ cây xoan đào Câu 7 Phần I Đề 23"
    maxWidth="max-w-[600px]"
  />
);

// Phần I - Câu 12: Cắt bốn góc tấm bìa hình vuông gấp thành hộp không nắp
export const DiagramDe23BoxCutP1Q12: React.FC = () => (
  <DiagramImg
    src="/assets/de23/p1_q12.png"
    alt="Tấm bìa hình vuông cắt bốn góc gấp thành hộp không nắp Câu 12 Phần I Đề 23"
    maxWidth="max-w-[480px]"
  />
);

// Phần II - Câu 2: Bảng tần số ghép nhóm thời gian tập thể dục của 32 người CLB Yoga và CLB Gym
export const DiagramDe23TableP2Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de23/p2_q2.png"
    alt="Bảng tần số ghép nhóm thời gian tập thể dục CLB Yoga và CLB Gym Câu 2 Phần II Đề 23"
    maxWidth="max-w-[580px]"
  />
);

// Phần II - Câu 4: Hình hộp chữ nhật nội tiếp trong tứ diện ABCD trong Oxyz
export const DiagramDe23TetraBoxP2Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de23/p2_q4.png"
    alt="Hình hộp chữ nhật nội tiếp trong tứ diện ABCD Câu 4 Phần II Đề 23"
    maxWidth="max-w-[380px]"
  />
);

// Phần III - Câu 3: Hình chữ nhật ABCD và mặt phẳng (alpha) trong hệ trục Oxyz
export const DiagramDe23RectPlaneP3Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de23/p3_q3.png"
    alt="Hình chữ nhật ABCD và mặt phẳng alpha trong Oxyz Câu 3 Phần III Đề 23"
    maxWidth="max-w-[340px]"
  />
);

// Phần III - Câu 4: Bảng ô vuông 5x5 với hai đường đi p, q từ A đến B và hình tô màu H
export const DiagramDe23GridPathsP3Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de23/p3_q4.png"
    alt="Bảng ô vuông 5x5 minh họa hình H giữa hai đường đi p, q Câu 4 Phần III Đề 23"
    maxWidth="max-w-[360px]"
  />
);

// Phần III - Câu 5: Hyperbol và đường tròn (C) tâm A(0;5) bán kính 1
export const DiagramDe23HyperbolaP3Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de23/p3_q5.png"
    alt="Hyperbol và đường tròn tâm A(0;5) Câu 5 Phần III Đề 23"
    maxWidth="max-w-[340px]"
  />
);

// Phần III - Câu 6: Phân phối 6 mũ đen và 6 mũ trắng cho 4 học sinh A, B, C, D
export const DiagramDe23HatsP3Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de23/p3_q6.png"
    alt="Minh họa phân phối 6 mũ đen và 6 mũ trắng cho 4 học sinh Câu 6 Phần III Đề 23"
    maxWidth="max-w-[440px]"
  />
);
