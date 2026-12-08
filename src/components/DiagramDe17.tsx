import React from 'react';

// Phần I - Câu 2: Đồ thị hàm số phân thức y = (-x + 1)/(x + 1)
export const DiagramDe17GraphP1Q2: React.FC = () => {
  const ox = 165;
  const oy = 115;
  const s = 26;

  const toX = (x: number) => ox + x * s;
  const toY = (y: number) => oy - y * s;

  // Left branch: x from -4.8 to -1.48 => y = (-x + 1)/(x + 1)
  const leftPts: string[] = [];
  for (let x = -4.8; x <= -1.52; x += 0.04) {
    const y = (-x + 1) / (x + 1);
    leftPts.push(`${toX(x).toFixed(2)},${toY(y).toFixed(2)}`);
  }

  // Right branch: x from -0.68 to 3.4 => y = (-x + 1)/(x + 1)
  const rightPts: string[] = [];
  for (let x = -0.66; x <= 3.4; x += 0.04) {
    const y = (-x + 1) / (x + 1);
    rightPts.push(`${toX(x).toFixed(2)},${toY(y).toFixed(2)}`);
  }

  return (
    <svg
      viewBox="0 0 285 245"
      className="w-full max-w-[270px] mx-auto select-none bg-white"
      aria-label="Đồ thị hàm số Câu 2 Phần I Đề 17"
    >
      <defs>
        <marker id="de17-p1q2-arr" markerWidth="6.5" markerHeight="6.5" refX="5.2" refY="3.25" orient="auto">
          <path d="M 0 0.8 L 5.8 3.25 L 0 5.7 z" fill="#111827" />
        </marker>
      </defs>

      {/* Coordinate axes */}
      <line x1="30" y1={oy} x2="262" y2={oy} stroke="#111827" strokeWidth="1.2" markerEnd="url(#de17-p1q2-arr)" />
      <line x1={ox} y1="228" x2={ox} y2="16" stroke="#111827" strokeWidth="1.2" markerEnd="url(#de17-p1q2-arr)" />

      {/* Vertical asymptote x = -1 and horizontal asymptote y = -1 (solid thin lines as in original PDF) */}
      <line x1={toX(-1)} y1="16" x2={toX(-1)} y2="228" stroke="#111827" strokeWidth="1" />
      <line x1="30" y1={toY(-1)} x2="260" y2={toY(-1)} stroke="#111827" strokeWidth="1" />

      {/* Dashed lines for (-3, -2) */}
      <line x1={toX(-3)} y1={oy} x2={toX(-3)} y2={toY(-2)} stroke="#111827" strokeWidth="1" strokeDasharray="3.5 3" />
      <line x1={toX(-3)} y1={toY(-2)} x2={ox} y2={toY(-2)} stroke="#111827" strokeWidth="1" strokeDasharray="3.5 3" />

      {/* Function branches */}
      <polyline fill="none" stroke="#111827" strokeWidth="1.6" points={leftPts.join(' ')} />
      <polyline fill="none" stroke="#111827" strokeWidth="1.6" points={rightPts.join(' ')} />

      {/* Dots at (-3, -2), (0, 1), (1, 0) */}
      <circle cx={toX(-3)} cy={toY(-2)} r="2.1" fill="#111827" />
      <circle cx={toX(0)} cy={toY(1)} r="2.1" fill="#111827" />
      <circle cx={toX(1)} cy={toY(0)} r="2.1" fill="#111827" />

      {/* Labels */}
      <text x={toX(-3)} y={oy - 5} fontSize="12.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−3</text>
      <text x={toX(-1) - 8} y={oy - 5} fontSize="12.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−1</text>
      <text x={toX(1) + 4} y={oy - 5} fontSize="12.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">1</text>
      <text x={ox - 9} y={oy + 14} fontSize="13.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">O</text>

      <text x={ox + 7} y={toY(1) + 2} fontSize="12.5" fontFamily="Times New Roman, serif" fill="#111827">1</text>
      <text x={ox - 10} y={toY(-1) - 4} fontSize="12.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−1</text>
      <line x1={ox - 3} y1={toY(-2)} x2={ox + 3} y2={toY(-2)} stroke="#111827" strokeWidth="1" />
      <text x={ox - 10} y={toY(-2) + 12} fontSize="12.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−2</text>

      <text x="255" y={oy - 5} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">x</text>
      <text x={ox + 7} y="24" fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">y</text>
    </svg>
  );
};

// Phần I - Câu 4: Đồ thị hàm số bậc ba y = f(x) = -x^3 + 3x - 2
export const DiagramDe17GraphP1Q4: React.FC = () => {
  const ox = 148;
  const oy = 82;
  const s = 32;

  const toX = (x: number) => ox + x * s;
  const toY = (y: number) => oy - y * s;

  // f(x) = -x^3 + 3x - 2
  const pts: string[] = [];
  for (let x = -2.18; x <= 2.18; x += 0.03) {
    const y = -x * x * x + 3 * x - 2;
    pts.push(`${toX(x).toFixed(2)},${toY(y).toFixed(2)}`);
  }

  return (
    <svg
      viewBox="0 0 290 250"
      className="w-full max-w-[275px] mx-auto select-none bg-white"
      aria-label="Đồ thị hàm số Câu 4 Phần I Đề 17"
    >
      <defs>
        <marker id="de17-p1q4-arr" markerWidth="6.5" markerHeight="6.5" refX="5.2" refY="3.25" orient="auto">
          <path d="M 0 0.8 L 5.8 3.25 L 0 5.7 z" fill="#111827" />
        </marker>
      </defs>

      {/* Coordinate axes */}
      <line x1="25" y1={oy} x2="262" y2={oy} stroke="#111827" strokeWidth="1.2" markerEnd="url(#de17-p1q4-arr)" />
      <line x1={ox} y1="235" x2={ox} y2="14" stroke="#111827" strokeWidth="1.2" markerEnd="url(#de17-p1q4-arr)" />

      {/* Dashed lines for (-1, -4) */}
      <line x1={toX(-1)} y1={oy} x2={toX(-1)} y2={toY(-4)} stroke="#111827" strokeWidth="1.1" strokeDasharray="3.5 3" />
      <line x1={toX(-1)} y1={toY(-4)} x2={ox} y2={toY(-4)} stroke="#111827" strokeWidth="1.1" strokeDasharray="3.5 3" />

      {/* Right angle mark at origin */}
      <polyline
        points={`${ox},${oy - 7} ${ox + 7},${oy - 7} ${ox + 7},${oy}`}
        fill="none"
        stroke="#111827"
        strokeWidth="1"
      />

      {/* Cubic curve */}
      <polyline fill="none" stroke="#111827" strokeWidth="1.5" points={pts.join(' ')} />

      {/* Key dots */}
      <circle cx={toX(-2)} cy={toY(0)} r="2.1" fill="#111827" />
      <circle cx={toX(-1)} cy={toY(-4)} r="2.1" fill="#111827" />
      <circle cx={toX(0)} cy={toY(-2)} r="2.1" fill="#111827" />
      <circle cx={toX(1)} cy={toY(0)} r="2.1" fill="#111827" />
      <circle cx={toX(0)} cy={toY(1)} r="2.1" fill="#111827" />

      {/* Labels */}
      <text x={toX(-2) - 10} y={oy + 15} fontSize="12.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−2</text>
      <text x={toX(-1)} y={oy - 6} fontSize="12.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−1</text>
      <text x={toX(1)} y={oy - 6} fontSize="12.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">1</text>
      <text x={ox - 9} y={oy + 14} fontSize="12.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">O</text>

      <text x={ox - 8} y={toY(1) + 4} fontSize="12.5" fontFamily="Times New Roman, serif" textAnchor="end" fill="#111827">1</text>
      <text x={ox + 6} y={toY(-2) + 4} fontSize="12.5" fontFamily="Times New Roman, serif" fill="#111827">−2</text>
      <text x={ox + 6} y={toY(-4) + 4} fontSize="12.5" fontFamily="Times New Roman, serif" fill="#111827">−4</text>

      <text x="256" y={oy - 5} fontSize="13.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">x</text>
      <text x={ox + 7} y="22" fontSize="13.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">y</text>
    </svg>
  );
};

// Phần I - Câu 6: Bảng biến thiên có đường hai sọc tại x = 1
export const DiagramDe17BBTP1Q6: React.FC = () => {
  return (
    <svg
      viewBox="0 0 470 140"
      className="w-full max-w-[450px] mx-auto select-none bg-white"
      aria-label="Bảng biến thiên Câu 6 Phần I Đề 17"
    >
      <defs>
        <marker id="de17-p1q6-arr" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
          <path d="M 0 0.8 L 6 3.25 L 0 5.7 z" fill="#111827" />
        </marker>
      </defs>

      {/* Dividers */}
      <line x1="15" y1="30" x2="455" y2="30" stroke="#111827" strokeWidth="1.1" />
      <line x1="15" y1="56" x2="455" y2="56" stroke="#111827" strokeWidth="1.1" />
      <line x1="48" y1="8" x2="48" y2="132" stroke="#111827" strokeWidth="1.1" />

      {/* Double vertical bar at x = 1 (x=200) */}
      <line x1="198" y1="30" x2="198" y2="132" stroke="#111827" strokeWidth="1.1" />
      <line x1="202" y1="30" x2="202" y2="132" stroke="#111827" strokeWidth="1.1" />

      {/* Row 1: x */}
      <text x="31" y="23" fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" textAnchor="middle" fill="#111827">x</text>
      <text x="68" y="23" fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−∞</text>
      <text x="200" y="23" fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">1</text>
      <text x="325" y="23" fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">3</text>
      <text x="438" y="23" fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">+∞</text>

      {/* Row 2: y' */}
      <text x="31" y="48" fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" textAnchor="middle" fill="#111827">y&apos;</text>
      <text x="130" y="48" fontSize="14.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">+</text>
      <text x="262" y="48" fontSize="14.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">+</text>
      <text x="325" y="48" fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">0</text>
      <text x="380" y="48" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−</text>

      {/* Row 3: y */}
      <text x="31" y="96" fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" textAnchor="middle" fill="#111827">y</text>
      <text x="68" y="122" fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−1</text>
      <text x="180" y="74" fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">+∞</text>

      <text x="219" y="122" fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−∞</text>
      <text x="325" y="74" fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">2</text>
      <text x="438" y="122" fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−∞</text>

      {/* Variation arrows */}
      <line x1="84" y1="115" x2="165" y2="75" stroke="#111827" strokeWidth="1.1" markerEnd="url(#de17-p1q6-arr)" />
      <line x1="234" y1="115" x2="310" y2="75" stroke="#111827" strokeWidth="1.1" markerEnd="url(#de17-p1q6-arr)" />
      <line x1="340" y1="75" x2="420" y2="115" stroke="#111827" strokeWidth="1.1" markerEnd="url(#de17-p1q6-arr)" />
    </svg>
  );
};

// Phần I - Câu 8: Bảng thu nhập theo tháng của người lao động (ô tiêu đề màu vàng)
export const DiagramDe17TableP1Q8: React.FC = () => {
  return (
    <div className="w-full max-w-[560px] mx-auto my-1 overflow-x-auto">
      <table className="w-full border-collapse border border-slate-900 text-slate-900 text-center text-sm sm:text-base font-serif bg-white">
        <tbody>
          <tr>
            <td className="border border-slate-900 px-3 py-1.5 bg-[#facc15] font-normal leading-tight">
              Thu nhập
              <br />
              (triệu đồng)
            </td>
            <td className="border border-slate-900 px-3 py-1.5">[5;8)</td>
            <td className="border border-slate-900 px-3 py-1.5">[8;11)</td>
            <td className="border border-slate-900 px-3 py-1.5">[11;14)</td>
            <td className="border border-slate-900 px-3 py-1.5">[14;17)</td>
            <td className="border border-slate-900 px-3 py-1.5">[17; 20)</td>
          </tr>
          <tr>
            <td className="border border-slate-900 px-3 py-1.5 bg-[#facc15] font-normal">Số người</td>
            <td className="border border-slate-900 px-3 py-1.5">30</td>
            <td className="border border-slate-900 px-3 py-1.5">55</td>
            <td className="border border-slate-900 px-3 py-1.5">45</td>
            <td className="border border-slate-900 px-3 py-1.5">30</td>
            <td className="border border-slate-900 px-3 py-1.5">20</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

// Phần I - Câu 12: Đồ thị hàm số y = f(x) màu đỏ và tiếp tuyến d màu xanh tại x = 4
export const DiagramDe17GraphP1Q12: React.FC = () => {
  const ox = 122;
  const oy = 132;
  const sx = 22;
  const sy = 20;

  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  // Tangent line d passes through (0, 0) and (4, 3): y = 0.75 * x
  // Red cubic curve y = f(x) is tangent to d at (4, 3):
  // Let f(x) = 3 + 0.75*(x - 4) + 0.14*(x - 4)^2 + 0.015*(x - 4)^3?
  // Wait: in the drawing, on the left of x=4, the red curve has a local maximum near x = 0.4 (y ~ 2.4) and a local minimum near x = 2.6 (y ~ 2.0), then rises and touches line d at (4, 3) with slope 0.75, and continues rising steeply for x > 4!
  // Let's craft f(x) so that f(4) = 3, f'(4) = 0.75, local min near x = 2.5, local max near x = 0.3:
  // Since f'(x) = a*(x - 0.3)*(x - 2.5): at x = 4, (4 - 0.3)*(4 - 2.5) = 3.7 * 1.5 = 5.55 => a = 0.75 / 5.55 = 0.135135
  // Integrate f'(x) = 0.135135 * (x^2 - 2.8x + 0.75):
  // F(x) = 0.135135 * (x^3 / 3 - 1.4 * x^2 + 0.75 * x)
  // f(x) = 3 + F(x) - F(4). Let's check values:
  // F(4) = 0.135135 * (64/3 - 22.4 + 3) = 0.135135 * (1.9333) = 0.261
  // At x = 0: f(0) = 3 - 0.261 = 2.74
  // At x = -3.2: F(-3.2) = 0.135135 * (-10.92 - 14.34 - 2.4) = -3.74 => f(-3.2) = -1.0
  const calcF = (x: number) => {
    const F = (t: number) => 0.135135 * ((t * t * t) / 3 - 1.4 * t * t + 0.75 * t);
    return 3 + F(x) - F(4);
  };

  const curvePts: string[] = [];
  for (let x = -3.2; x <= 5.4; x += 0.06) {
    curvePts.push(`${toX(x).toFixed(2)},${toY(calcF(x)).toFixed(2)}`);
  }

  return (
    <svg
      viewBox="0 0 320 205"
      className="w-full max-w-[310px] mx-auto select-none bg-white"
      aria-label="Đồ thị hàm số y = f(x) và tiếp tuyến d Câu 12 Phần I Đề 17"
    >
      <defs>
        <marker id="de17-p1q12-arr" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
          <path d="M 0 0.8 L 6 3.25 L 0 5.7 z" fill="#111827" />
        </marker>
      </defs>

      {/* Coordinate axes */}
      <line x1="25" y1={oy} x2="300" y2={oy} stroke="#111827" strokeWidth="1.25" markerEnd="url(#de17-p1q12-arr)" />
      <line x1={ox} y1="190" x2={ox} y2="14" stroke="#111827" strokeWidth="1.25" markerEnd="url(#de17-p1q12-arr)" />

      {/* Dashed lines for (4, 3) */}
      <line x1={ox} y1={toY(3)} x2={toX(4)} y2={toY(3)} stroke="#111827" strokeWidth="1" strokeDasharray="2.5 2.5" />
      <line x1={toX(4)} y1={oy} x2={toX(4)} y2={toY(3)} stroke="#111827" strokeWidth="1" strokeDasharray="2.5 2.5" />

      {/* Blue tangent line d passing through (0, 0) and (4, 3) */}
      <line
        x1={toX(-3.6)}
        y1={toY(-3.6 * 0.75)}
        x2={toX(6.8)}
        y2={toY(6.8 * 0.75)}
        stroke="#0284c7"
        strokeWidth="1.45"
      />

      {/* Red curve y = f(x) */}
      <polyline fill="none" stroke="#dc2626" strokeWidth="1.7" points={curvePts.join(' ')} />

      {/* Labels */}
      <text x={ox + 4} y={oy + 15} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">O</text>
      <text x={toX(4)} y={oy + 16} fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">4</text>
      <text x={ox - 6} y={toY(3) - 3} fontSize="14" fontFamily="Times New Roman, serif" textAnchor="end" fill="#111827">3</text>

      <text x="294" y={oy + 14} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">x</text>
      <text x={ox - 12} y="21" fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">y</text>

      <text x={toX(-3.2)} y={toY(-3.2 * 0.75) - 6} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">d</text>
      <text x={toX(4.8)} y="30" fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">
        y = f(x)
      </text>
    </svg>
  );
};

// Phần II - Câu 2: Bảng xét dấu đạo hàm f'(x)
export const DiagramDe17SignTableP2Q2: React.FC = () => {
  return (
    <svg
      viewBox="0 0 470 92"
      className="w-full max-w-[450px] mx-auto select-none bg-white"
      aria-label="Bảng xét dấu f'(x) Câu 2 Phần II Đề 17"
    >
      {/* Outer border and dividers */}
      <rect x="10" y="10" width="450" height="72" fill="none" stroke="#111827" strokeWidth="1.2" />
      <line x1="10" y1="44" x2="460" y2="44" stroke="#111827" strokeWidth="1.2" />
      <line x1="72" y1="10" x2="72" y2="82" stroke="#111827" strokeWidth="1.2" />

      {/* Double vertical bar at x = 1 (x = 225) in f'(x) row */}
      <line x1="223" y1="44" x2="223" y2="82" stroke="#111827" strokeWidth="1.2" />
      <line x1="227" y1="44" x2="227" y2="82" stroke="#111827" strokeWidth="1.2" />

      {/* Row 1: x */}
      <text x="41" y="32" fontSize="15.5" fontFamily="Times New Roman, serif" fontStyle="italic" textAnchor="middle" fill="#111827">x</text>
      <text x="96" y="32" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−∞</text>
      <text x="150" y="32" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−1</text>
      <text x="225" y="32" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">1</text>
      <text x="305" y="32" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">2</text>
      <text x="382" y="32" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">3</text>
      <text x="435" y="32" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">+∞</text>

      {/* Row 2: f'(x) */}
      <text x="41" y="68" fontSize="15.5" fontFamily="Times New Roman, serif" fontStyle="italic" textAnchor="middle" fill="#111827">f&apos;(x)</text>
      <text x="122" y="68" fontSize="16" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−</text>
      <text x="150" y="68" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">0</text>
      <text x="188" y="68" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">+</text>
      <text x="265" y="68" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">+</text>
      <text x="305" y="68" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">0</text>
      <text x="344" y="68" fontSize="16" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−</text>
      <text x="382" y="68" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">0</text>
      <text x="412" y="68" fontSize="15.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">+</text>
    </svg>
  );
};

// Phần II - Câu 3: Hình chóp P.ABC trong hệ trục Oxyz với mặt PAB tô màu vàng và điểm D
export const DiagramDe17PyramidP2Q3: React.FC = () => {
  const A = { x: 145, y: 138 }; // A ≡ O
  const P = { x: 145, y: 42 };
  const B = { x: 96, y: 175 };
  const C = { x: 205, y: 175 };
  const D = { x: 124, y: 126 };

  return (
    <svg
      viewBox="0 0 310 205"
      className="w-full max-w-[295px] mx-auto select-none bg-white"
      aria-label="Hình chóp P.ABC trong hệ trục Oxyz Câu 3 Phần II Đề 17"
    >
      <defs>
        <marker id="de17-p2q3-arr" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
          <path d="M 0 0.8 L 6 3.25 L 0 5.7 z" fill="#b91c1c" />
        </marker>
      </defs>

      {/* Shaded yellow triangle PAB */}
      <polygon
        points={`${P.x},${P.y} ${A.x},${A.y} ${B.x},${B.y}`}
        fill="#facc15"
        fillOpacity="0.65"
        stroke="none"
      />

      {/* Coordinate axes (crimson arrows for Ox, Oy, Oz) */}
      <line x1={A.x} y1={A.y} x2="262" y2={A.y} stroke="#b91c1c" strokeWidth="1.2" markerEnd="url(#de17-p2q3-arr)" />
      <line x1={A.x} y1={A.y} x2={A.x} y2="16" stroke="#b91c1c" strokeWidth="1.2" markerEnd="url(#de17-p2q3-arr)" />
      <line x1={A.x} y1={A.y} x2="72" y2="193" stroke="#b91c1c" strokeWidth="1.2" markerEnd="url(#de17-p2q3-arr)" />

      {/* Dashed hidden edge AC */}
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#1d2f6f" strokeWidth="1.35" strokeDasharray="4.5 3.5" />

      {/* Solid blue edges of pyramid P.ABC */}
      <line x1={P.x} y1={P.y} x2={A.x} y2={A.y} stroke="#1d2f6f" strokeWidth="1.5" />
      <line x1={P.x} y1={P.y} x2={B.x} y2={B.y} stroke="#1d2f6f" strokeWidth="1.5" />
      <line x1={P.x} y1={P.y} x2={C.x} y2={C.y} stroke="#1d2f6f" strokeWidth="1.5" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#1d2f6f" strokeWidth="1.5" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#1d2f6f" strokeWidth="1.5" />

      {/* Point D inside triangle PAB */}
      <circle cx={D.x} cy={D.y} r="1.7" fill="#111827" />
      <text x={D.x + 4} y={D.y - 2} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">D</text>

      {/* Labels */}
      <text x={A.x - 6} y="24" fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">z</text>
      <text x={P.x - 13} y={P.y + 4} fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">P</text>
      <text x={A.x + 4} y={A.y - 4} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">
        A ≡ O
      </text>
      <text x="255" y={A.y - 5} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">y</text>
      <text x="68" y="185" fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">x</text>
      <text x={B.x - 5} y={B.y + 15} fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">B</text>
      <text x={C.x - 2} y={C.y + 15} fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">C</text>
    </svg>
  );
};

// Phần II - Câu 4: Biểu đồ tần số chiều cao của cây vú sữa (5 cột: 9, 20, 33, 25, 15)
export const DiagramDe17HistogramP2Q4: React.FC = () => {
  const bars = [
    { label: '[70; 80)', count: 9 },
    { label: '[80; 90)', count: 20 },
    { label: '[90; 100)', count: 33 },
    { label: '[100; 110)', count: 25 },
    { label: '[110; 120)', count: 15 },
  ];

  const baseY = 188;
  const scaleY = 4.6; // 33 * 4.6 = 151.8px

  return (
    <svg
      viewBox="0 0 430 232"
      className="w-full max-w-[410px] mx-auto select-none bg-white"
      aria-label="Biểu đồ tần số chiều cao cây vú sữa Câu 4 Phần II Đề 17"
    >
      {/* Vertical axis Title "Số cây" rotated */}
      <text
        x="24"
        y="118"
        fontSize="13.5"
        fontFamily="Times New Roman, serif"
        textAnchor="middle"
        fill="#111827"
        transform="rotate(-90, 24, 118)"
      >
        Số cây
      </text>

      {/* Bars */}
      {bars.map((b, idx) => {
        const bw = 42;
        const gap = 25;
        const x = 52 + idx * (bw + gap);
        const h = b.count * scaleY;
        const y = baseY - h;
        return (
          <g key={b.label}>
            <rect
              x={x}
              y={y}
              width={bw}
              height={h}
              fill="none"
              stroke="#334155"
              strokeWidth="1.35"
            />
            <text
              x={x + bw / 2}
              y={y + 18}
              fontSize="12.5"
              fontFamily="Times New Roman, serif"
              fontWeight="bold"
              textAnchor="middle"
              fill="#1e293b"
            >
              {b.count}
            </text>
            <text
              x={x + bw / 2}
              y={baseY + 15}
              fontSize="11.5"
              fontFamily="Times New Roman, serif"
              textAnchor="middle"
              fill="#1e293b"
            >
              {b.label}
            </text>
          </g>
        );
      })}

      {/* Bottom axis title */}
      <text
        x="230"
        y="224"
        fontSize="13.5"
        fontFamily="Times New Roman, serif"
        textAnchor="middle"
        fill="#111827"
      >
        Chiều cao (cm)
      </text>
    </svg>
  );
};

// Phần III - Câu 2: Parabol y = f(x) màu đỏ và hai tiếp tuyến d1 (xanh), d2 (cam) tại A, B
export const DiagramDe17ParabolaP3Q2: React.FC = () => {
  const ox = 152;
  const oy = 165;
  const s = 18;

  const toX = (x: number) => ox + x * s;
  const toY = (y: number) => oy - y * s;

  // For schematic fidelity matching original diagram:
  // Parabola opens downward, vertex in first quadrant at (1.0, 4.2), roots at D(-1.2, 0) and E(3.2, 0):
  // f(x) = -0.86 * (x - 1)^2 + 4.16
  // At A (on y-axis, x = 0): f(0) = 3.3, f'(0) = 1.72 => tangent d1: y = 1.72 * x + 3.3, crosses x-axis at C(-1.92, 0)
  // Let's make C = (-2.4, 0), D = (-1.2, 0), O = (0, 0) so CD = DO = 1.2!
  // If tangent d1 at A(0, yA) passes through C(-2.4, 0), and parabola passes through D(-1.2, 0), A(0, yA), E(3.0, 0):
  // Parabola: y = -0.75 * (x + 1.2) * (x - 3.0) = -0.75 * (x^2 - 1.8x - 3.6) = -0.75x^2 + 1.35x + 2.7
  // At A(0, 2.7): slope = 1.35 => line d1 through C(-2.0, 0) and A(0, 2.7): y = 1.35x + 2.7
  // At B(2.1, yB): yB = -0.75*(4.41) + 1.35*(2.1) + 2.7 = 2.2275, slope = -3.15 + 1.35 = -1.8
  // Tangent d2 at B(2.1, 2.2275): y = -1.8*(x - 2.1) + 2.2275 = -1.8x + 6.0075, crosses x-axis at F(3.34, 0)
  const evalP = (x: number) => -0.75 * x * x + 1.35 * x + 2.7;

  const parabolaPts: string[] = [];
  for (let x = -1.45; x <= 3.25; x += 0.05) {
    parabolaPts.push(`${toX(x).toFixed(2)},${toY(evalP(x)).toFixed(2)}`);
  }

  return (
    <svg
      viewBox="0 0 320 225"
      className="w-full max-w-[310px] mx-auto select-none bg-white"
      aria-label="Đồ thị parabol và hai tiếp tuyến d1, d2 Câu 2 Phần III Đề 17"
    >
      <defs>
        <marker id="de17-p3q2-arr" markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
          <path d="M 0 0.8 L 6 3.25 L 0 5.7 z" fill="#111827" />
        </marker>
      </defs>

      {/* Coordinate axes */}
      <line x1="25" y1={oy} x2="290" y2={oy} stroke="#111827" strokeWidth="1.25" markerEnd="url(#de17-p3q2-arr)" />
      <line x1={ox} y1="205" x2={ox} y2="20" stroke="#111827" strokeWidth="1.25" markerEnd="url(#de17-p3q2-arr)" />

      {/* Tangent line d1 (cyan/blue) through C(-2.0, 0) and A(0, 2.7) */}
      <line
        x1={toX(-2.55)}
        y1={toY(1.35 * -2.55 + 2.7)}
        x2={toX(2.85)}
        y2={toY(1.35 * 2.85 + 2.7)}
        stroke="#0284c7"
        strokeWidth="1.5"
      />

      {/* Tangent line d2 (orange) through B(2.1, 2.23) and F(3.34, 0) */}
      <line
        x1={toX(0.35)}
        y1={toY(-1.8 * 0.35 + 6.0075)}
        x2={toX(4.15)}
        y2={toY(-1.8 * 4.15 + 6.0075)}
        stroke="#ea580c"
        strokeWidth="1.5"
      />

      {/* Red parabola y = f(x) */}
      <polyline fill="none" stroke="#be123c" strokeWidth="2.1" points={parabolaPts.join(' ')} />

      {/* Equality double slash marks on CD and DO */}
      {/* Midpoint of C(-2.0) and D(-1.0) is x = -1.5; midpoint of D(-1.0) and O(0) is x = -0.5 */}
      <line x1={toX(-1.65) - 1.5} y1={oy + 3.5} x2={toX(-1.65) + 1.5} y2={oy - 3.5} stroke="#111827" strokeWidth="1.1" />
      <line x1={toX(-1.65) + 1.5} y1={oy + 3.5} x2={toX(-1.65) + 4.5} y2={oy - 3.5} stroke="#111827" strokeWidth="1.1" />

      <line x1={toX(-0.55) - 1.5} y1={oy + 3.5} x2={toX(-0.55) + 1.5} y2={oy - 3.5} stroke="#111827" strokeWidth="1.1" />
      <line x1={toX(-0.55) + 1.5} y1={oy + 3.5} x2={toX(-0.55) + 4.5} y2={oy - 3.5} stroke="#111827" strokeWidth="1.1" />

      {/* Dots at A and B */}
      <circle cx={toX(0)} cy={toY(2.7)} r="2.4" fill="#111827" />
      <circle cx={toX(2.1)} cy={toY(2.2275)} r="2.4" fill="#111827" />

      {/* Labels */}
      <text x={ox - 12} y={toY(2.7) - 3} fontSize="13.5" fontFamily="Times New Roman, serif" fill="#111827">A</text>
      <text x={toX(2.1) + 6} y={toY(2.2275) - 2} fontSize="13.5" fontFamily="Times New Roman, serif" fill="#111827">B</text>
      <text x={toX(-2.15)} y={oy - 5} fontSize="13" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">C</text>
      <text x={toX(-1.1)} y={oy + 15} fontSize="13" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">D</text>
      <text x={ox + 5} y={oy + 14} fontSize="13" fontFamily="Times New Roman, serif" fill="#111827">O</text>
      <text x={toX(2.85)} y={oy + 15} fontSize="13" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">E</text>
      <text x={toX(3.6)} y={oy - 5} fontSize="13" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">F</text>

      <text x={toX(3.1)} y={toY(1.35 * 2.85 + 2.7) + 4} fontSize="13.5" fontFamily="Times New Roman, serif" fill="#111827">
        d<tspan dy="3" fontSize="10">1</tspan>
      </text>
      <text x={toX(4.15) + 4} y={toY(-1.8 * 4.15 + 6.0075) + 8} fontSize="13.5" fontFamily="Times New Roman, serif" fill="#111827">
        d<tspan dy="3" fontSize="10">2</tspan>
      </text>

      <text x="294" y={oy + 4} fontSize="13.5" fontFamily="Times New Roman, serif" fill="#111827">x</text>
      <text x={ox - 3} y="15" fontSize="13.5" fontFamily="Times New Roman, serif" fill="#111827">y</text>
    </svg>
  );
};

// Phần III - Câu 3: Hình lập phương ABCD.A1B1C1D1 và điểm E là trung điểm CC1
export const DiagramDe17CubeP3Q3: React.FC = () => {
  // Top face: D1(135, 32) back-left, C1(255, 32) back-right, A1(85, 68) front-left, B1(205, 68) front-right
  // Bottom face: D(135, 152) back-left, C(255, 152) back-right, A(85, 188) front-left, B(205, 188) front-right
  const D1 = { x: 135, y: 32 };
  const C1 = { x: 255, y: 32 };
  const A1 = { x: 85, y: 68 };
  const B1 = { x: 205, y: 68 };

  const D = { x: 135, y: 152 };
  const C = { x: 255, y: 152 };
  const A = { x: 85, y: 188 };
  const B = { x: 205, y: 188 };

  // E is midpoint of CC1: (255, 92)
  const E = { x: 255, y: 92 };

  return (
    <svg
      viewBox="0 0 320 220"
      className="w-full max-w-[300px] mx-auto select-none bg-white"
      aria-label="Hình lập phương ABCD.A1B1C1D1 Câu 3 Phần III Đề 17"
    >
      {/* Hidden dashed edges from D and dashed line AE */}
      <line x1={D1.x} y1={D1.y} x2={D.x} y2={D.y} stroke="#111827" strokeWidth="1.25" strokeDasharray="4.5 3.5" />
      <line x1={D.x} y1={D.y} x2={A.x} y2={A.y} stroke="#111827" strokeWidth="1.25" strokeDasharray="4.5 3.5" />
      <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke="#111827" strokeWidth="1.25" strokeDasharray="4.5 3.5" />
      <line x1={A.x} y1={A.y} x2={E.x} y2={E.y} stroke="#111827" strokeWidth="1.25" strokeDasharray="4.5 3.5" />

      {/* Solid visible top face edges */}
      <line x1={D1.x} y1={D1.y} x2={C1.x} y2={C1.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={C1.x} y1={C1.y} x2={B1.x} y2={B1.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={B1.x} y1={B1.y} x2={A1.x} y2={A1.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={A1.x} y1={A1.y} x2={D1.x} y2={D1.y} stroke="#111827" strokeWidth="1.4" />

      {/* Solid visible vertical edges */}
      <line x1={A1.x} y1={A1.y} x2={A.x} y2={A.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={B1.x} y1={B1.y} x2={B.x} y2={B.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={C1.x} y1={C1.y} x2={C.x} y2={C.y} stroke="#111827" strokeWidth="1.4" />

      {/* Solid visible bottom face edges */}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#111827" strokeWidth="1.4" />

      {/* Solid edges of plane (AD1E): AD1 and D1E */}
      <line x1={A.x} y1={A.y} x2={D1.x} y2={D1.y} stroke="#111827" strokeWidth="1.35" />
      <line x1={D1.x} y1={D1.y} x2={E.x} y2={E.y} stroke="#111827" strokeWidth="1.35" />

      {/* Vertex labels */}
      <text x={D1.x - 6} y={D1.y - 6} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">
        D<tspan dy="3" fontSize="10" fontStyle="normal">1</tspan>
      </text>
      <text x={C1.x - 4} y={C1.y - 6} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">
        C<tspan dy="3" fontSize="10" fontStyle="normal">1</tspan>
      </text>
      <text x={A1.x - 19} y={A1.y + 3} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">
        A<tspan dy="3" fontSize="10" fontStyle="normal">1</tspan>
      </text>
      <text x={B1.x - 18} y={B1.y + 15} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">
        B<tspan dy="3" fontSize="10" fontStyle="normal">1</tspan>
      </text>

      <text x={E.x + 6} y={E.y + 4} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">E</text>

      <text x={D.x - 16} y={D.y - 2} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">D</text>
      <text x={C.x + 5} y={C.y + 4} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">C</text>
      <text x={A.x - 5} y={A.y + 16} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">A</text>
      <text x={B.x - 4} y={B.y + 16} fontSize="14.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">B</text>
    </svg>
  );
};

// Phần III - Câu 5: 6 khối lập phương màu và bảng 6 ô màu tương ứng
export const DiagramDe17ColorCubesP3Q5: React.FC = () => {
  const cubes = [
    { x: 138, top: '#84cc16', front: '#a3e635', side: '#65a30d' }, // Green
    { x: 168, top: '#eab308', front: '#facc15', side: '#ca8a04' }, // Yellow
    { x: 198, top: '#a855f7', front: '#c084fc', side: '#7e22ce' }, // Purple
    { x: 228, top: '#3b82f6', front: '#60a5fa', side: '#2563eb' }, // Blue
    { x: 258, top: '#ef4444', front: '#f87171', side: '#dc2626' }, // Red
    { x: 288, top: '#f97316', front: '#fb923c', side: '#ea580c' }, // Orange
  ];

  // Helper to draw a 3D small cube at (x, y)
  const renderCube = (x: number, y: number, c: { top: string; front: string; side: string }, idx: number) => {
    const w = 18;
    const h = 15;
    const dx = 6;
    const dy = -5;
    return (
      <g key={idx}>
        {/* Front face */}
        <polygon
          points={`${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h}`}
          fill={c.front}
          stroke="#111827"
          strokeWidth="1.1"
        />
        {/* Top face */}
        <polygon
          points={`${x},${y} ${x + dx},${y + dy} ${x + w + dx},${y + dy} ${x + w},${y}`}
          fill={c.top}
          stroke="#111827"
          strokeWidth="1.1"
        />
        {/* Right side face */}
        <polygon
          points={`${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y + h + dy} ${x + w},${y + h}`}
          fill={c.side}
          stroke="#111827"
          strokeWidth="1.1"
        />
      </g>
    );
  };

  // Helper to draw a recessed colored slot on the perspective board
  // Skew vector along row: (+46, 0), along depth (top row to bottom row): (-24, +24)
  const renderSlot = (bx: number, by: number, borderColor: string, key: string) => {
    const w = 38;
    const dx = -16;
    const dy = 18;
    return (
      <g key={key}>
        {/* Outer colored frame */}
        <polygon
          points={`${bx},${by} ${bx + w},${by} ${bx + w + dx},${by + dy} ${bx + dx},${by + dy}`}
          fill={borderColor}
          stroke="#111827"
          strokeWidth="1.1"
        />
        {/* Inner white recessed well */}
        <polygon
          points={`${bx + 4},${by + 3.5} ${bx + w - 6},${by + 3.5} ${bx + w + dx - 3},${by + dy - 3.5} ${bx + dx + 7},${by + dy - 3.5}`}
          fill="#ffffff"
          stroke="#111827"
          strokeWidth="0.9"
        />
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 380 140"
      className="w-full max-w-[360px] mx-auto select-none bg-white"
      aria-label="6 khối lập phương màu và bảng 6 ô Câu 5 Phần III Đề 17"
    >
      {/* Perspective Board Top Surface */}
      <polygon
        points="115,32 342,32 276,105 49,105"
        fill="#ffffff"
        stroke="#111827"
        strokeWidth="1.4"
      />
      {/* Board Front Thickness */}
      <polygon
        points="49,105 276,105 276,117 49,117"
        fill="#f8fafc"
        stroke="#111827"
        strokeWidth="1.4"
      />
      {/* Board Right Side Thickness */}
      <polygon
        points="276,105 342,32 342,44 276,117"
        fill="#e2e8f0"
        stroke="#111827"
        strokeWidth="1.4"
      />

      {/* Row 1 of 3 slots on board: Purple, Blue, Red */}
      {renderSlot(142, 46, '#c084fc', 'slot-1')}
      {renderSlot(188, 46, '#60a5fa', 'slot-2')}
      {renderSlot(234, 46, '#f87171', 'slot-3')}

      {/* Row 2 of 3 slots on board: Green, Yellow, Orange */}
      {renderSlot(120, 70, '#84cc16', 'slot-4')}
      {renderSlot(166, 70, '#facc15', 'slot-5')}
      {renderSlot(212, 70, '#fb923c', 'slot-6')}

      {/* 6 Colored Cubes standing along the back edge */}
      {cubes.map((c, idx) => renderCube(c.x, 19, c, idx))}
    </svg>
  );
};

// Phần III - Câu 6: Hai hình trụ A, B nội tiếp trong hình nón tròn xoay
export const DiagramDe17ConeCylindersP3Q6: React.FC = () => {
  // Cone apex S(150, 18), base center O(150, 206), base rx = 78, ry = 20
  // Cylinder A (lower, light blue): height from y = 142 to y = 206
  // At y = 142: fraction from apex = (142 - 18)/(206 - 18) = 124/188 = 0.6596 => rxA = 78 * 0.6596 = 51.4, ryA = 13.2
  // Cylinder B (upper, light green): height from y = 78 to y = 142
  // At y = 78: fraction from apex = (78 - 18)/188 = 60/188 = 0.3191 => rxB = 78 * 0.3191 = 24.9, ryB = 6.8

  return (
    <svg
      viewBox="0 0 300 240"
      className="w-full max-w-[260px] mx-auto select-none bg-white"
      aria-label="Hai hình trụ A, B nội tiếp hình nón Câu 6 Phần III Đề 17"
    >
      {/* Cone background fill (warm golden-beige tint matching PDF) */}
      <path
        d="M 150 18 L 72 206 A 78 20 0 0 0 228 206 Z"
        fill="#f6d58e"
        fillOpacity="0.65"
        stroke="none"
      />

      {/* Cylinder A (lower cylinder - soft blue) */}
      <path
        d="M 98.6 142 L 98.6 206 A 51.4 13.2 0 0 0 201.4 206 L 201.4 142 Z"
        fill="#bfdbfe"
        fillOpacity="0.72"
        stroke="none"
      />
      <ellipse
        cx="150"
        cy="142"
        rx="51.4"
        ry="13.2"
        fill="#dbeafe"
        fillOpacity="0.85"
        stroke="#1e293b"
        strokeWidth="1.2"
      />

      {/* Cylinder B (upper cylinder - soft green) */}
      <path
        d="M 125.1 78 L 125.1 142 A 24.9 6.8 0 0 0 174.9 142 L 174.9 78 Z"
        fill="#bbf7d0"
        fillOpacity="0.75"
        stroke="none"
      />
      <ellipse
        cx="150"
        cy="78"
        rx="24.9"
        ry="6.8"
        fill="#dcfce7"
        stroke="#1e293b"
        strokeWidth="1.2"
      />

      {/* Dashed back half of cylinder A bottom base */}
      <path
        d="M 98.6 206 A 51.4 13.2 0 0 1 201.4 206"
        fill="none"
        stroke="#334155"
        strokeWidth="1.05"
        strokeDasharray="3.5 3"
      />
      {/* Solid front half of cylinder A bottom base */}
      <path
        d="M 98.6 206 A 51.4 13.2 0 0 0 201.4 206"
        fill="none"
        stroke="#1e293b"
        strokeWidth="1.15"
      />

      {/* Cylinder A vertical side walls */}
      <line x1="98.6" y1="142" x2="98.6" y2="206" stroke="#1e293b" strokeWidth="1.2" />
      <line x1="201.4" y1="142" x2="201.4" y2="206" stroke="#1e293b" strokeWidth="1.2" />

      {/* Dashed back half of cylinder B bottom base */}
      <path
        d="M 125.1 142 A 24.9 6.8 0 0 1 174.9 142"
        fill="none"
        stroke="#334155"
        strokeWidth="1.05"
        strokeDasharray="3 2.5"
      />
      {/* Solid front half of cylinder B bottom base */}
      <path
        d="M 125.1 142 A 24.9 6.8 0 0 0 174.9 142"
        fill="none"
        stroke="#1e293b"
        strokeWidth="1.15"
      />

      {/* Cylinder B vertical side walls */}
      <line x1="125.1" y1="78" x2="125.1" y2="142" stroke="#1e293b" strokeWidth="1.2" />
      <line x1="174.9" y1="78" x2="174.9" y2="142" stroke="#1e293b" strokeWidth="1.2" />

      {/* Dashed back half of cone base */}
      <path
        d="M 72 206 A 78 20 0 0 1 228 206"
        fill="none"
        stroke="#334155"
        strokeWidth="1.1"
        strokeDasharray="4 3.5"
      />
      {/* Solid front half of cone base */}
      <path
        d="M 72 206 A 78 20 0 0 0 228 206"
        fill="none"
        stroke="#111827"
        strokeWidth="1.35"
      />

      {/* Cone outer generators */}
      <line x1="150" y1="18" x2="72" y2="206" stroke="#111827" strokeWidth="1.35" />
      <line x1="150" y1="18" x2="228" y2="206" stroke="#111827" strokeWidth="1.35" />

      {/* Labels B and A */}
      <text x="182" y="75" fontSize="16" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">B</text>
      <text x="208" y="138" fontSize="16" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">A</text>
    </svg>
  );
};
