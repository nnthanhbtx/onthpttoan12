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

// Phần I - Câu 5: Bảng biến thiên hàm số y = f(x) xác định trên R \ {-1}
export const DiagramDe21BBTP1Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p1_q5.png"
    alt="Bảng biến thiên hàm số y = f(x) Câu 5 Phần I Đề 21"
    maxWidth="max-w-[560px]"
  />
);

// Phần I - Câu 6: Đồ thị hàm số bậc ba
export const DiagramDe21GraphP1Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p1_q6.png"
    alt="Đồ thị hàm số Câu 6 Phần I Đề 21"
    maxWidth="max-w-[260px]"
  />
);

// Phần I - Câu 7: Một phần đồ thị hàm số f(x)
export const DiagramDe21GraphP1Q7: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p1_q7.png"
    alt="Một phần đồ thị hàm số f(x) Câu 7 Phần I Đề 21"
    maxWidth="max-w-[300px]"
  />
);

// Phần I - Câu 11: Bảng điểm bài kiểm tra môn Toán lớp 10A
export const DiagramDe21TableP1Q11: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p1_q11.png"
    alt="Bảng điểm bài kiểm tra môn Toán lớp 10A Câu 11 Phần I Đề 21"
    maxWidth="max-w-[540px]"
  />
);

// Phần II - Câu 1: Bảng thống kê điểm thi đánh giá năng lực của 120 học sinh
export const DiagramDe21TableP2Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p2_q1.png"
    alt="Bảng thống kê điểm thi đánh giá năng lực 120 học sinh Câu 1 Phần II Đề 21"
    maxWidth="max-w-[580px]"
  />
);

// Phần II - Câu 2: Bảng quảng cáo hình chữ nhật ABED trong hệ trục Oxyz
export const DiagramDe21BillboardP2Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p2_q2.png"
    alt="Bảng quảng cáo ABED trong không gian Oxyz Câu 2 Phần II Đề 21"
    maxWidth="max-w-[340px]"
  />
);

// Phần II - Câu 4: Đồ thị hàm số phân thức y = (ax + b)/(cx - 1)
export const DiagramDe21GraphP2Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p2_q4.png"
    alt="Đồ thị hàm số phân thức Câu 4 Phần II Đề 21"
    maxWidth="max-w-[300px]"
  />
);

// Phần III - Câu 1: Bảng thời gian sử dụng điện thoại của 42 học sinh
export const DiagramDe21TableP3Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p3_q1.png"
    alt="Bảng thời gian sử dụng điện thoại 42 học sinh Câu 1 Phần III Đề 21"
    maxWidth="max-w-[600px]"
  />
);

// Phần III - Câu 2: Sơ đồ địa điểm A, B, C và bờ sông PQ
export const DiagramDe21RiverP3Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p3_q2.png"
    alt="Sơ đồ địa điểm A, B, C và bờ sông PQ Câu 2 Phần III Đề 21"
    maxWidth="max-w-[380px]"
  />
);

// Phần III - Câu 3: Lăng trụ đứng tam giác đều ABC.A1B1C1 trong hệ trục Axyz
export const DiagramDe21PrismP3Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p3_q3.png"
    alt="Lăng trụ đứng tam giác đều ABC.A1B1C1 Câu 3 Phần III Đề 21"
    maxWidth="max-w-[300px]"
  />
);

// Phần III - Câu 5: Tủ tiệm cắt tóc gồm 5 kệ, mỗi kệ 9 móc treo
export const DiagramDe21ShelfP3Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p3_q5.png"
    alt="Tủ của tiệm cắt tóc gồm 5 kệ 9 móc treo Câu 5 Phần III Đề 21"
    maxWidth="max-w-[380px]"
  />
);

// Phần III - Câu 6: Mặt cắt cây cầu qua thung lũng
export const DiagramDe21BridgeP3Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de21/p3_q6.png"
    alt="Mặt cắt cây cầu qua thung lũng Câu 6 Phần III Đề 21"
    maxWidth="max-w-[340px]"
  />
);
