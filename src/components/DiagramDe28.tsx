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

// Phần I - Câu 1: Đồ thị hàm số phân thức y = (ax + b)/(cx + d) có TCĐ x = 2
export const DiagramDe28GraphP1Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de28/p1_q1.png"
    alt="Đồ thị hàm số phân thức Câu 1 Phần I Đề 28"
    maxWidth="max-w-[280px]"
  />
);

// Phần I - Câu 6: Bảng biến thiên hàm số y = f(x) trên đoạn [-1; 3]
export const DiagramDe28BBTP1Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de28/p1_q6.png"
    alt="Bảng biến thiên hàm số trên [-1; 3] Câu 6 Phần I Đề 28"
    maxWidth="max-w-[440px]"
  />
);

// Phần I - Câu 7: Đồ thị hàm số bậc ba có hệ số a < 0
export const DiagramDe28GraphP1Q7: React.FC = () => (
  <DiagramImg
    src="/assets/de28/p1_q7.png"
    alt="Đồ thị hàm số bậc ba Câu 7 Phần I Đề 28"
    maxWidth="max-w-[280px]"
  />
);

// Phần I - Câu 8: Bảng biến thiên hàm số bậc ba y = f(x)
export const DiagramDe28BBTP1Q8: React.FC = () => (
  <DiagramImg
    src="/assets/de28/p1_q8.png"
    alt="Bảng biến thiên hàm số bậc ba Câu 8 Phần I Đề 28"
    maxWidth="max-w-[500px]"
  />
);

// Phần I - Câu 10: Bảng thống kê thời gian hoàn thành một bài tập của nhóm học sinh
export const DiagramDe28TableP1Q10: React.FC = () => (
  <DiagramImg
    src="/assets/de28/p1_q10.png"
    alt="Bảng thống kê thời gian hoàn thành bài tập Câu 10 Phần I Đề 28"
    maxWidth="max-w-[560px]"
  />
);

// Phần II - Câu 3: Đường gấp khúc ABCD trong hệ trục tọa độ Oxyz
export const DiagramDe28OxyzP2Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de28/p2_q3.png"
    alt="Đường gấp khúc ABCD trong không gian Oxyz Câu 3 Phần II Đề 28"
    maxWidth="max-w-[340px]"
  />
);

// Phần II - Câu 4: Bảng thống kê độ dài quãng đường bác tài xế lái xe mỗi ngày trong một tháng
export const DiagramDe28TableP2Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de28/p2_q4.png"
    alt="Bảng thống kê độ dài quãng đường mỗi ngày Câu 4 Phần II Đề 28"
    maxWidth="max-w-[600px]"
  />
);

// Phần III - Câu 5: Đường cong (V) quỹ tích điểm P có PF1 * PF2 = 8
export const DiagramDe28CurveP3Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de28/p3_q5.png"
    alt="Đường cong (V) với hai điểm F1, F2 và giao điểm M, N Câu 5 Phần III Đề 28"
    maxWidth="max-w-[320px]"
  />
);

// Phần III - Câu 6: Quy luật di chuyển của đầu con rắn tham ăn trên lưới tọa độ
export const DiagramDe28SnakeP3Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de28/p3_q6.png"
    alt="Đường đi của đầu con rắn trên mặt phẳng tọa độ Câu 6 Phần III Đề 28"
    maxWidth="max-w-[460px]"
  />
);
