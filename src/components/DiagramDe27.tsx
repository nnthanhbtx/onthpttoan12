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

// Phần I - Câu 1: Bảng phân bố tần số số phút học bài buổi tối của 100 học sinh
export const DiagramDe27TableP1Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de27/p1_q1.png"
    alt="Bảng phân bố tần số số phút học bài Câu 1 Phần I Đề 27"
    maxWidth="max-w-[520px]"
  />
);

// Phần I - Câu 6: Đồ thị hàm số phân thức y = x/(x - 1)
export const DiagramDe27GraphP1Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de27/p1_q6.png"
    alt="Đồ thị hàm số phân thức Câu 6 Phần I Đề 27"
    maxWidth="max-w-[320px]"
  />
);

// Phần I - Câu 12: Elip (C) với hai tiêu điểm F1, F2 và trung điểm Q của PF2
export const DiagramDe27EllipseP1Q12: React.FC = () => (
  <DiagramImg
    src="/assets/de27/p1_q12.png"
    alt="Đồ thị elip (C) với tam giác QOF2 Câu 12 Phần I Đề 27"
    maxWidth="max-w-[300px]"
  />
);

// Phần II - Câu 1: Bảng tần số ghép nhóm chiều cao học sinh lớp 12A1
export const DiagramDe27TableP2Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de27/p2_q1.png"
    alt="Bảng tần số ghép nhóm chiều cao học sinh lớp 12A1 Câu 1 Phần II Đề 27"
    maxWidth="max-w-[560px]"
  />
);

// Phần II - Câu 2: Lưỡng chóp S.ABCD.T trong hệ trục tọa độ Oxyz
export const DiagramDe27BipyramidP2Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de27/p2_q2.png"
    alt="Lưỡng chóp S.ABCD.T trong hệ trục tọa độ Oxyz Câu 2 Phần II Đề 27"
    maxWidth="max-w-[280px]"
  />
);

// Phần II - Câu 3: Đồ thị hàm số bậc hai trên bậc nhất y = (ax^2 + bx + 1)/(cx + d)
export const DiagramDe27GraphP2Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de27/p2_q3.png"
    alt="Đồ thị hàm số phân thức Câu 3 Phần II Đề 27"
    maxWidth="max-w-[340px]"
  />
);

// Phần III - Câu 1: Hình hộp ABCD-A'B'C'D' với điểm M là giao điểm BC' và B'C
export const DiagramDe27ParallelepipedP3Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de27/p3_q1.png"
    alt="Hình hộp ABCD-A'B'C'D' Câu 1 Phần III Đề 27"
    maxWidth="max-w-[320px]"
  />
);

// Phần III - Câu 2: Bình thủy tinh dạng tứ diện đều nghiêng chứa chất lỏng
export const DiagramDe27TetraLiquidP3Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de27/p3_q2.png"
    alt="Bình thủy tinh tứ diện đều chứa chất lỏng Câu 2 Phần III Đề 27"
    maxWidth="max-w-[240px]"
  />
);

// Phần III - Câu 3: Tam giác ABC biểu diễn khu đa chức năng công viên với điểm D và góc theta
export const DiagramDe27ParkP3Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de27/p3_q3.png"
    alt="Khu đa chức năng tam giác ABC với điểm nghỉ chân D Câu 3 Phần III Đề 27"
    maxWidth="max-w-[340px]"
  />
);

// Phần III - Câu 4: Bàn phím số két sắt điện tử từ 0 đến 9
export const DiagramDe27KeypadP3Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de27/p3_q4.png"
    alt="Bàn phím số két sắt điện tử Câu 4 Phần III Đề 27"
    maxWidth="max-w-[400px]"
  />
);
