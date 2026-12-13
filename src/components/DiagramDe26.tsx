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

// Phần I - Câu 2: Bảng thống kê điểm thi tốt nghiệp môn Toán lớp 12D
export const DiagramDe26TableP1Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de26/p1_q2.png"
    alt="Bảng thống kê điểm thi môn Toán lớp 12D Câu 2 Phần I Đề 26"
    maxWidth="max-w-[560px]"
  />
);

// Phần I - Câu 3: Biểu đồ Ven tập hợp A, B trong tập vũ trụ U
export const DiagramDe26VennP1Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de26/p1_q3.png"
    alt="Biểu đồ Ven phần gạch sọc A \ B Câu 3 Phần I Đề 26"
    maxWidth="max-w-[240px]"
  />
);

// Phần II - Câu 2: Đồ thị vận tốc y = v(t) của điểm P trên đoạn [0; 6]
export const DiagramDe26VelocityP2Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de26/p2_q2.png"
    alt="Đồ thị vận tốc y = v(t) Câu 2 Phần II Đề 26"
    maxWidth="max-w-[360px]"
  />
);

// Phần II - Câu 3: Hình chóp S_k.ABCD trong hệ trục tọa độ Oxyz
export const DiagramDe26PyramidP2Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de26/p2_q3.png"
    alt="Hình chóp S_k.ABCD trong hệ trục tọa độ Oxyz Câu 3 Phần II Đề 26"
    maxWidth="max-w-[360px]"
  />
);

// Phần II - Câu 4: Bảng thống kê giá đóng cửa của hai mã cổ phiếu A và B trong 50 ngày
export const DiagramDe26TableP2Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de26/p2_q4.png"
    alt="Bảng thống kê giá đóng cửa cổ phiếu A và B Câu 4 Phần II Đề 26"
    maxWidth="max-w-[600px]"
  />
);

// Phần III - Câu 1: Khối năm mặt ABCDEF với AD, BE, CF vuông góc với (ABC)
export const DiagramDe26SolidP3Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de26/p3_q1.png"
    alt="Khối năm mặt ABCDEF Câu 1 Phần III Đề 26"
    maxWidth="max-w-[280px]"
  />
);

// Phần III - Câu 3: Hình chóp tứ giác P-ABCD với E trên PD và F trên AB
export const DiagramDe26PyramidP3Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de26/p3_q3.png"
    alt="Hình chóp tứ giác P-ABCD Câu 3 Phần III Đề 26"
    maxWidth="max-w-[300px]"
  />
);

// Phần III - Câu 4: Khay hình chữ nhật 16 ngăn (4x4) và bình chất lỏng
export const DiagramDe26TrayP3Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de26/p3_q4.png"
    alt="Khay hình chữ nhật 16 ngăn và bình chất lỏng Câu 4 Phần III Đề 26"
    maxWidth="max-w-[380px]"
  />
);

// Phần III - Câu 6: Đồ thị y = e^x, y = ln x, đường thẳng y = -x + t và tam giác OAB
export const DiagramDe26CurvesP3Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de26/p3_q6.png"
    alt="Đồ thị y = e^x, y = ln x và tam giác OAB Câu 6 Phần III Đề 26"
    maxWidth="max-w-[340px]"
  />
);
