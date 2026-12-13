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

// Phần I - Câu 3: Đồ thị hàm số bậc ba y = f(x)
export const DiagramDe24GraphP1Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de24/p1_q3.png"
    alt="Đồ thị hàm số y = f(x) Câu 3 Phần I Đề 24"
    maxWidth="max-w-[300px]"
  />
);

// Phần I - Câu 5: Đồ thị hàm số y = f(x) trên đoạn [-2; 2]
export const DiagramDe24GraphP1Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de24/p1_q5.png"
    alt="Đồ thị hàm số y = f(x) trên đoạn [-2; 2] Câu 5 Phần I Đề 24"
    maxWidth="max-w-[320px]"
  />
);

// Phần I - Câu 8: Bảng thời gian hoàn thành một bài tập của học sinh
export const DiagramDe24TableP1Q8: React.FC = () => (
  <DiagramImg
    src="/assets/de24/p1_q8.png"
    alt="Bảng thời gian hoàn thành một bài tập Câu 8 Phần I Đề 24"
    maxWidth="max-w-[580px]"
  />
);

// Phần II - Câu 2: Khối chóp S.ABCD có đáy hình diều trong hệ trục Oxyz
export const DiagramDe24PyramidP2Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de24/p2_q2.png"
    alt="Khối chóp S.ABCD có đáy hình diều trong Oxyz Câu 2 Phần II Đề 24"
    maxWidth="max-w-[340px]"
  />
);

// Phần II - Câu 4: Bảng cân nặng của 25 quả táo ở thùng A và thùng B
export const DiagramDe24TableP2Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de24/p2_q4.png"
    alt="Bảng cân nặng 25 quả táo ở hai thùng A và B Câu 4 Phần II Đề 24"
    maxWidth="max-w-[600px]"
  />
);

// Phần III - Câu 4: Hình chóp tứ giác đều có hai mặt bên đối diện tô màu vàng
export const DiagramDe24PyramidP3Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de24/p3_q4.png"
    alt="Hình chóp tứ giác đều có hai mặt bên tô cùng màu Câu 4 Phần III Đề 24"
    maxWidth="max-w-[260px]"
  />
);
