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

// Phần I - Câu 4: Đồ thị 4 hàm số logarit y = log_a x, log_b x, log_c x, log_d x
export const DiagramDe18GraphP1Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p1_q4.png"
    alt="Đồ thị các hàm số logarit Câu 4 Phần I Đề 18"
    maxWidth="max-w-[360px]"
  />
);

// Phần I - Câu 5: Đồ thị hàm phân thức bậc nhất trên bậc nhất
export const DiagramDe18GraphP1Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p1_q5.png"
    alt="Đồ thị hàm số Câu 5 Phần I Đề 18"
    maxWidth="max-w-[340px]"
  />
);

// Phần I - Câu 6: Bảng thời gian truy cập Internet mỗi buổi tối
export const DiagramDe18TableP1Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p1_q6.png"
    alt="Bảng số liệu thời gian truy cập Internet Câu 6 Phần I Đề 18"
    maxWidth="max-w-[600px]"
  />
);

// Phần I - Câu 8: Bảng biến thiên hàm số y = f(x)
export const DiagramDe18BBTP1Q8: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p1_q8.png"
    alt="Bảng biến thiên Câu 8 Phần I Đề 18"
    maxWidth="max-w-[480px]"
  />
);

// Phần I - Câu 9: Bảng quãng đường đi bộ mỗi ngày của bác Hương
export const DiagramDe18TableP1Q9: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p1_q9.png"
    alt="Bảng thống kê quãng đường đi bộ Câu 9 Phần I Đề 18"
    maxWidth="max-w-[600px]"
  />
);

// Phần II - Câu 2: Hình khối chóp cụt đứng ABCD.EFGH trong hệ trục Oxyz
export const DiagramDe18FrustumP2Q2: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p2_q2.png"
    alt="Khối chóp cụt đứng ABCD.EFGH Câu 2 Phần II Đề 18"
    maxWidth="max-w-[360px]"
  />
);

// Phần II - Câu 3: Quỹ đạo tàu lượn y = f(x) trong hệ trục Oxy
export const DiagramDe18RollercoasterP2Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p2_q3.png"
    alt="Đồ thị chuyển động tàu lượn Câu 3 Phần II Đề 18"
    maxWidth="max-w-[480px]"
  />
);

// Phần II - Câu 4: Bảng thống kê số giờ làm thêm sinh viên năm tư
export const DiagramDe18TableP2Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p2_q4.png"
    alt="Bảng thống kê số giờ làm thêm Câu 4 Phần II Đề 18"
    maxWidth="max-w-[600px]"
  />
);

// Phần III - Câu 3: Gấp hình bình hành ABCD theo đường chéo BD
export const DiagramDe18ParallelogramP3Q3: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p3_q3.png"
    alt="Hình bình hành ABCD gấp theo đường chéo BD Câu 3 Phần III Đề 18"
    maxWidth="max-w-[340px]"
  />
);

// Phần III - Câu 4: Hai hình nón bằng nhau nội tiếp hình cầu bán kính 5
export const DiagramDe18SphereConesP3Q4: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p3_q4.png"
    alt="Hai hình nón nội tiếp hình cầu Câu 4 Phần III Đề 18"
    maxWidth="max-w-[320px]"
  />
);

// Phần III - Câu 5: Gấp tứ giác ABCD theo đường thẳng AC thành D'
export const DiagramDe18QuadFoldP3Q5: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p3_q5.png"
    alt="Tứ giác ABCD gấp theo AC Câu 5 Phần III Đề 18"
    maxWidth="max-w-[320px]"
  />
);

// Phần III - Câu 6: Bảng hộp thư 8 căn hộ của chung cư
export const DiagramDe18MailboxP3Q6: React.FC = () => (
  <DiagramImg
    src="/assets/de18/p3_q6.png"
    alt="Bảng hộp thư 8 căn hộ Câu 6 Phần III Đề 18"
    maxWidth="max-w-[380px]"
  />
);
