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

// Phần I - Câu 3: Đồ thị hàm số phân thức có TCĐ x = 1, TCN y = 2
export const DiagramDe20GraphP1Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de20/p1_q3.png"
    alt="Đồ thị hàm số y = f(x) Câu 3 Phần I Đề 20"
    maxWidth="max-w-[300px]"
  />
);

// Phần I - Câu 7: Bảng chiều cao của 45 học sinh lớp 12A
export const DiagramDe20TableP1Q7: React.FC = () => (
  <DiagramImg
    src="/assets/de20/p1_q7.png"
    alt="Bảng thống kê chiều cao 45 học sinh lớp 12A Câu 7 Phần I Đề 20"
    maxWidth="max-w-[600px]"
  />
);

// Phần I - Câu 8: Đồ thị hàm số bậc ba có cực đại tại x = 0, cực tiểu tại x = 2
export const DiagramDe20GraphP1Q8: React.FC = () => (
  <DiagramImg
    src="/assets/de20/p1_q8.png"
    alt="Đồ thị hàm số y = f(x) Câu 8 Phần I Đề 20"
    maxWidth="max-w-[260px]"
  />
);

// Phần II - Câu 1: Đồ thị đường cong (C) của f(x) = (x - 2)/(x - 1)
export const DiagramDe20GraphP2Q1: React.FC = () => (
  <DiagramImg
    src="/assets/de20/p2_q1.png"
    alt="Đồ thị đường cong (C) Câu 1 Phần II Đề 20"
    maxWidth="max-w-[260px]"
  />
);

// Phần II - Câu 3: Hình chóp tứ giác đều S.ABCD gắn vào hệ trục tọa độ Oxyz
export const DiagramDe20PyramidP2Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de20/p2_q3.png"
    alt="Hình chóp tứ giác đều S.ABCD trong hệ trục Oxyz Câu 3 Phần II Đề 20"
    maxWidth="max-w-[300px]"
  />
);

// Phần II - Câu 4: Bảng điểm trung bình môn Toán cuối năm lớp 12A và 12B
export const DiagramDe20TableP2Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de20/p2_q4.png"
    alt="Bảng điểm trung bình môn Toán lớp 12A và 12B Câu 4 Phần II Đề 20"
    maxWidth="max-w-[600px]"
  />
);

// Phần III - Câu 3: Chiếc Container buộc vào móc S bằng 4 sợi dây cáp SA, SB, SC, SD
export const DiagramDe20ContainerP3Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de20/p3_q3.png"
    alt="Chiếc Container buộc vào móc S bằng 4 dây cáp Câu 3 Phần III Đề 20"
    maxWidth="max-w-[320px]"
  />
);

// Phần III - Câu 4: Mặt cắt ngang con kênh hình thang cân có góc ở đáy 120 độ
export const DiagramDe20CanalP3Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de20/p3_q4.png"
    alt="Mặt cắt ngang dẫn nước của con kênh hình thang cân Câu 4 Phần III Đề 20"
    maxWidth="max-w-[300px]"
  />
);

// Phần III - Câu 5: Lưới ô vuông 4x4 tô màu 6 ô vàng và 10 ô trắng
export const DiagramDe20GridP3Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de20/p3_q5.png"
    alt="Hình vuông 4x4 tô màu Câu 5 Phần III Đề 20"
    maxWidth="max-w-[280px]"
  />
);

// Phần III - Câu 6: Dãy đường tròn C1, C2, C3, C4, C5 tiếp xúc hai đường thẳng l và m
export const DiagramDe20CirclesP3Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de20/p3_q6.png"
    alt="Dãy đường tròn C_k tiếp xúc hai đường thẳng l và m Câu 6 Phần III Đề 20"
    maxWidth="max-w-[480px]"
  />
);
