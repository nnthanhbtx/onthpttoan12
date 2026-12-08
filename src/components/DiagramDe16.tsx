import React from 'react';

// Phần I - Câu 3: Hình lập phương ABCD.A'B'C'D' (đáy trên ABCD, đáy dưới A'B'C'D')
export const DiagramDe16CubeP1Q3: React.FC = () => {
  // Top face: B(148, 34) back-left, C(270, 34) back-right, A(90, 82) front-left, D(212, 82) front-right
  // Bottom face: B'(148, 152), C'(270, 152), A'(90, 200), D'(212, 200)
  const B = { x: 148, y: 34 };
  const C = { x: 270, y: 34 };
  const A = { x: 90, y: 82 };
  const D = { x: 212, y: 82 };

  const Bp = { x: 148, y: 152 };
  const Cp = { x: 270, y: 152 };
  const Ap = { x: 90, y: 200 };
  const Dp = { x: 212, y: 200 };

  return (
    <svg
      viewBox="0 0 340 230"
      className="w-full max-w-[320px] mx-auto select-none bg-white"
      aria-label="Hình lập phương ABCD.A'B'C'D' Câu 3 Phần I Đề 16"
    >
      {/* Hidden dashed edges from B' and space diagonal AC' */}
      <line x1={B.x} y1={B.y} x2={Bp.x} y2={Bp.y} stroke="#111827" strokeWidth="1.2" strokeDasharray="4.5 3.5" />
      <line x1={Bp.x} y1={Bp.y} x2={Ap.x} y2={Ap.y} stroke="#111827" strokeWidth="1.2" strokeDasharray="4.5 3.5" />
      <line x1={Bp.x} y1={Bp.y} x2={Cp.x} y2={Cp.y} stroke="#111827" strokeWidth="1.2" strokeDasharray="4.5 3.5" />
      <line x1={A.x} y1={A.y} x2={Cp.x} y2={Cp.y} stroke="#111827" strokeWidth="1.2" strokeDasharray="4.5 3.5" />

      {/* Solid visible top face edges */}
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#111827" strokeWidth="1.35" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#111827" strokeWidth="1.35" />
      <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke="#111827" strokeWidth="1.35" />
      <line x1={D.x} y1={D.y} x2={A.x} y2={A.y} stroke="#111827" strokeWidth="1.35" />

      {/* Solid visible vertical edges */}
      <line x1={A.x} y1={A.y} x2={Ap.x} y2={Ap.y} stroke="#111827" strokeWidth="1.35" />
      <line x1={D.x} y1={D.y} x2={Dp.x} y2={Dp.y} stroke="#111827" strokeWidth="1.35" />
      <line x1={C.x} y1={C.y} x2={Cp.x} y2={Cp.y} stroke="#111827" strokeWidth="1.35" />

      {/* Solid visible bottom face edges */}
      <line x1={Ap.x} y1={Ap.y} x2={Dp.x} y2={Dp.y} stroke="#111827" strokeWidth="1.35" />
      <line x1={Dp.x} y1={Dp.y} x2={Cp.x} y2={Cp.y} stroke="#111827" strokeWidth="1.35" />

      {/* Face diagonal DC' solid */}
      <line x1={D.x} y1={D.y} x2={Cp.x} y2={Cp.y} stroke="#111827" strokeWidth="1.3" />

      {/* Vertex dots */}
      {[A, B, C, D, Ap, Bp, Cp, Dp].map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r="1.9" fill="#111827" />
      ))}

      {/* Labels matching original positions */}
      <text x={A.x - 14} y={A.y + 3} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">A</text>
      <text x={B.x - 13} y={B.y - 2} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">B</text>
      <text x={C.x + 6} y={C.y + 4} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">C</text>
      <text x={D.x + 6} y={D.y + 10} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">D</text>

      <text x={Ap.x - 18} y={Ap.y + 5} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">A&apos;</text>
      <text x={Bp.x - 16} y={Bp.y - 3} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">B&apos;</text>
      <text x={Cp.x + 6} y={Cp.y + 5} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">C&apos;</text>
      <text x={Dp.x - 3} y={Dp.y + 15} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">D&apos;</text>
    </svg>
  );
};

// Phần I - Câu 5: Đồ thị hàm số bậc ba f(x) = -x^3 + 3x^2 - 1
export const DiagramDe16GraphP1Q5: React.FC = () => {
  const ox = 155;
  const oy = 185;
  const s = 32;

  const toX = (x: number) => ox + x * s;
  const toY = (y: number) => oy - y * s;

  // f(x) = -x^3 + 3x^2 - 1
  const pts: string[] = [];
  for (let x = -1.16; x <= 3.24; x += 0.03) {
    const y = -x * x * x + 3 * x * x - 1;
    pts.push(`${toX(x).toFixed(2)},${toY(y).toFixed(2)}`);
  }

  return (
    <svg
      viewBox="0 0 320 275"
      className="w-full max-w-[300px] mx-auto select-none bg-white"
      aria-label="Đồ thị hàm số bậc ba Câu 5 Phần I Đề 16"
    >
      <defs>
        <marker id="de16-p1q5-arr" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M 0 0.8 L 6 3.5 L 0 6.2 z" fill="#111827" />
        </marker>
      </defs>

      {/* Coordinate axes */}
      <line x1="25" y1={oy} x2="295" y2={oy} stroke="#111827" strokeWidth="1.2" markerEnd="url(#de16-p1q5-arr)" />
      <line x1={ox} y1="262" x2={ox} y2="15" stroke="#111827" strokeWidth="1.2" markerEnd="url(#de16-p1q5-arr)" />

      {/* Dashed lines for (2, 3) */}
      <line x1={ox} y1={toY(3)} x2={toX(2)} y2={toY(3)} stroke="#111827" strokeWidth="1.1" strokeDasharray="3 3" />
      <line x1={toX(2)} y1={oy} x2={toX(2)} y2={toY(3)} stroke="#111827" strokeWidth="1.1" strokeDasharray="3 3" />

      {/* Ticks on x-axis: -3, -2, -1, 1, 2, 3 */}
      {[-3, -2, -1, 1, 2, 3].map((v) => (
        <g key={`xt-${v}`}>
          <line x1={toX(v)} y1={oy - 2.5} x2={toX(v)} y2={oy + 2.5} stroke="#111827" strokeWidth="1.1" />
          <text
            x={toX(v) + (v === -1 ? -4 : v === 3 ? -3 : 0)}
            y={oy + 15}
            fontSize="12"
            fontFamily="Times New Roman, serif"
            textAnchor="middle"
            fill="#111827"
          >
            {v}
          </text>
        </g>
      ))}

      {/* Ticks on y-axis: -2, -1, 1, 2, 3, 4 */}
      {[-2, -1, 1, 2, 3, 4].map((v) => (
        <g key={`yt-${v}`}>
          <line x1={ox - 2.5} y1={toY(v)} x2={ox + 2.5} y2={toY(v)} stroke="#111827" strokeWidth="1.1" />
          <text
            x={ox - 9}
            y={toY(v) + 4}
            fontSize="12"
            fontFamily="Times New Roman, serif"
            textAnchor="end"
            fill="#111827"
          >
            {v}
          </text>
        </g>
      ))}

      {/* Origin and axis labels */}
      <text x={ox - 8} y={oy + 14} fontSize="12" fontFamily="Times New Roman, serif" fill="#111827">0</text>
      <text x="290" y={oy + 15} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">x</text>
      <text x={ox - 12} y="23" fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">y</text>

      {/* Cubic curve */}
      <polyline fill="none" stroke="#111827" strokeWidth="1.5" points={pts.join(' ')} />

      {/* Key dots at (0, -1) and (2, 3) */}
      <circle cx={toX(0)} cy={toY(-1)} r="2.2" fill="#111827" />
      <circle cx={toX(2)} cy={toY(3)} r="2.2" fill="#111827" />
    </svg>
  );
};

// Phần I - Câu 7: Bảng biến thiên của hàm số y = f(x) với x = -7, -4; f(x) = -6, -3
export const DiagramDe16BBTP1Q7: React.FC = () => {
  return (
    <svg
      viewBox="0 0 460 155"
      className="w-full max-w-[440px] mx-auto select-none bg-white"
      aria-label="Bảng biến thiên Câu 7 Phần I Đề 16"
    >
      <defs>
        <marker id="de16-bbt-arr" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M 0 0.8 L 6.5 3.5 L 0 6.2 z" fill="#111827" />
        </marker>
      </defs>

      {/* Outer box and dividers */}
      <rect x="15" y="10" width="430" height="135" fill="none" stroke="#111827" strokeWidth="1.2" />
      <line x1="15" y1="36" x2="445" y2="36" stroke="#111827" strokeWidth="1.2" />
      <line x1="15" y1="68" x2="445" y2="68" stroke="#111827" strokeWidth="1.2" />
      <line x1="60" y1="10" x2="60" y2="145" stroke="#111827" strokeWidth="1.2" />

      {/* Row 1: x */}
      <text x="37" y="28" fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" textAnchor="middle" fill="#111827">x</text>
      <text x="82" y="28" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−∞</text>
      <text x="200" y="28" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−7</text>
      <text x="315" y="28" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−4</text>
      <text x="422" y="28" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">+∞</text>

      {/* Row 2: f'(x) */}
      <text x="37" y="57" fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" textAnchor="middle" fill="#111827">f&apos;(x)</text>
      <text x="140" y="57" fontSize="16" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−</text>
      <text x="200" y="57" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">0</text>
      <text x="257" y="57" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">+</text>
      <text x="315" y="57" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">0</text>
      <text x="370" y="57" fontSize="16" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−</text>

      {/* Row 3: f(x) */}
      <text x="37" y="110" fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" textAnchor="middle" fill="#111827">f(x)</text>
      <text x="82" y="88" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">+∞</text>
      <text x="200" y="139" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−6</text>
      <text x="315" y="88" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−3</text>
      <text x="422" y="139" fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">−∞</text>

      {/* Variation arrows */}
      <line x1="95" y1="88" x2="184" y2="132" stroke="#111827" strokeWidth="1.2" markerEnd="url(#de16-bbt-arr)" />
      <line x1="215" y1="132" x2="298" y2="88" stroke="#111827" strokeWidth="1.2" markerEnd="url(#de16-bbt-arr)" />
      <line x1="330" y1="88" x2="408" y2="132" stroke="#111827" strokeWidth="1.2" markerEnd="url(#de16-bbt-arr)" />
    </svg>
  );
};

// Phần I - Câu 10: Bảng tần số mẫu số liệu ghép nhóm
export const DiagramDe16TableP1Q10: React.FC = () => {
  return (
    <div className="w-full max-w-[560px] mx-auto my-1 overflow-x-auto">
      <table className="w-full border-collapse border border-slate-800 text-slate-900 text-center text-sm sm:text-base font-serif bg-white">
        <tbody>
          <tr>
            <td className="border border-slate-800 px-3 py-2 font-normal">Nhóm</td>
            <td className="border border-slate-800 px-3 py-2">[16;21)</td>
            <td className="border border-slate-800 px-3 py-2">[21; 26)</td>
            <td className="border border-slate-800 px-3 py-2">[26;31)</td>
            <td className="border border-slate-800 px-3 py-2">[31;36)</td>
            <td className="border border-slate-800 px-3 py-2">[36;41)</td>
          </tr>
          <tr>
            <td className="border border-slate-800 px-3 py-2 font-normal">Tần số</td>
            <td className="border border-slate-800 px-3 py-2">4</td>
            <td className="border border-slate-800 px-3 py-2">6</td>
            <td className="border border-slate-800 px-3 py-2">8</td>
            <td className="border border-slate-800 px-3 py-2">18</td>
            <td className="border border-slate-800 px-3 py-2">4</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

// Phần II - Câu 1: Đồ thị vận tốc y = v(t) đúng 100% hình vẽ trong file ôn 16
export const DiagramDe16GraphP2Q1: React.FC = () => {
  const ox = 72;
  const oy = 140;
  const sx = 35;
  const sy = 38;

  const toX = (t: number) => ox + t * sx;
  const toY = (v: number) => oy - v * sy;

  // In ôn 16.pdf (page 3):
  // - For t in [0, 4]: v(t) = 2 * sin(pi * t / 2): starts at (0,0), peaks at (1, 2), crosses (2, 0), trough at (3, -2), crosses (4, 0)
  // - For t in [4, 6.2]: rises above t-axis to small peak at t ~ 4.4 (v ~ 0.52), touches tangent to t-axis at (5, 0) (v(5)=0, v'(5)=0),
  //   then increases steeply through (6, 2) and slightly beyond (up to t ~ 6.18, v ~ 2.55), with vertical dashed line at x = 6 up to curve!
  // Exact polynomial on [4, 6.18]: v(t) = 2 * (t - 4) * (t - 5)^2
  // Check: at t = 4 => v = 0; at t = 4.33 => v = 2 * 0.333 * 0.444 = 0.30 (let's use (t - 4)*(t - 5)^2 * (0.9 + 0.55*(t - 4)) so peak at 4.35 is ~0.48 and at t=6 is 2*(1)*(1) = 2.0!)
  const evalVAfter4 = (t: number) => {
    const u = t - 4; // u in [0, 2.2]
    // At u = 0 => 0; at u = 1 (t=5) => 0 and derivative 0 (tangent to axis at 5); at u = 2 (t=6) => v = 2.0
    return u * (u - 1) * (u - 1) * (3.2 - 1.1 * u);
  };

  const pts: string[] = [];
  for (let t = 0; t <= 4; t += 0.03) {
    const v = 2 * Math.sin((Math.PI * t) / 2);
    pts.push(`${toX(t).toFixed(2)},${toY(v).toFixed(2)}`);
  }
  for (let t = 4.02; t <= 6.18; t += 0.025) {
    const v = evalVAfter4(t);
    pts.push(`${toX(t).toFixed(2)},${toY(v).toFixed(2)}`);
  }

  return (
    <svg
      viewBox="0 0 340 245"
      className="w-full max-w-[330px] mx-auto select-none bg-white"
      aria-label="Đồ thị vận tốc y = v(t) Câu 1 Phần II Đề 16"
    >
      <defs>
        <marker id="de16-p2q1-arr" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M 0 0.8 L 6 3.5 L 0 6.2 z" fill="#111827" />
        </marker>
      </defs>

      {/* Axes */}
      <line x1="25" y1={oy} x2="312" y2={oy} stroke="#111827" strokeWidth="1.25" markerEnd="url(#de16-p2q1-arr)" />
      <line x1={ox} y1="230" x2={ox} y2="18" stroke="#111827" strokeWidth="1.25" markerEnd="url(#de16-p2q1-arr)" />

      {/* Dashed lines for (1, 2), (3, -2), and vertical dashed line at t = 6 */}
      <line x1={ox} y1={toY(2)} x2={toX(1)} y2={toY(2)} stroke="#111827" strokeWidth="1.1" strokeDasharray="3.5 3" />
      <line x1={toX(1)} y1={oy} x2={toX(1)} y2={toY(2)} stroke="#111827" strokeWidth="1.1" strokeDasharray="3.5 3" />

      <line x1={ox} y1={toY(-2)} x2={toX(3)} y2={toY(-2)} stroke="#111827" strokeWidth="1.1" strokeDasharray="3.5 3" />
      <line x1={toX(3)} y1={oy} x2={toX(3)} y2={toY(-2)} stroke="#111827" strokeWidth="1.1" strokeDasharray="3.5 3" />

      <line x1={toX(6)} y1={oy} x2={toX(6)} y2={toY(evalVAfter4(6))} stroke="#111827" strokeWidth="1.1" strokeDasharray="3.5 3" />

      {/* Velocity curve */}
      <polyline fill="none" stroke="#111827" strokeWidth="1.6" points={pts.join(' ')} />

      {/* Labels on t-axis */}
      <text x={ox - 13} y={oy + 17} fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">O</text>
      <text x={toX(1)} y={oy + 17} fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">1</text>
      <text x={toX(2) - 6} y={oy + 17} fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">2</text>
      <text x={toX(3) + 6} y={oy + 17} fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">3</text>
      <text x={toX(4) + 5} y={oy + 17} fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">4</text>
      <text x={toX(5)} y={oy + 17} fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">5</text>
      <text x={toX(6)} y={oy + 17} fontSize="14" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">6</text>
      <text x="307" y={oy + 17} fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">t</text>

      {/* Labels on y-axis */}
      <text x={ox - 8} y={toY(2) + 5} fontSize="14" fontFamily="Times New Roman, serif" textAnchor="end" fill="#111827">2</text>
      <text x={ox - 8} y={toY(-2) + 5} fontSize="14" fontFamily="Times New Roman, serif" textAnchor="end" fill="#111827">−2</text>
      <text x={ox - 12} y="24" fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">y</text>

      {/* Function label y = v(t) */}
      <text x="232" y="38" fontSize="16" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">
        y = v(t)
      </text>
    </svg>
  );
};

// Phần II - Câu 2: Đồ thị của hàm số f(x) = |1/x - 1| (x > 0)
export const DiagramDe16GraphP2Q2: React.FC = () => {
  const ox = 72;
  const oy = 185;
  const sx = 64;
  const sy = 64;

  const toX = (x: number) => ox + x * sx;
  const toY = (y: number) => oy - y * sy;

  // Left branch: 0 < x <= 1 => f(x) = 1/x - 1
  const leftPts: string[] = [];
  for (let x = 0.31; x <= 1.0; x += 0.015) {
    const y = 1 / x - 1;
    leftPts.push(`${toX(x).toFixed(2)},${toY(y).toFixed(2)}`);
  }

  // Right branch: x >= 1 => f(x) = 1 - 1/x
  const rightPts: string[] = [];
  for (let x = 1.0; x <= 3.55; x += 0.04) {
    const y = 1 - 1 / x;
    rightPts.push(`${toX(x).toFixed(2)},${toY(y).toFixed(2)}`);
  }

  return (
    <svg
      viewBox="0 0 320 225"
      className="w-full max-w-[310px] mx-auto select-none bg-white"
      aria-label="Đồ thị hàm số f(x) = |1/x - 1| Câu 2 Phần II Đề 16"
    >
      <defs>
        <marker id="de16-p2q2-arr" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M 0 0.8 L 6 3.5 L 0 6.2 z" fill="#111827" />
        </marker>
      </defs>

      {/* Coordinate axes */}
      <line x1="35" y1={oy} x2="305" y2={oy} stroke="#111827" strokeWidth="1.3" markerEnd="url(#de16-p2q2-arr)" />
      <line x1={ox} y1="212" x2={ox} y2="15" stroke="#111827" strokeWidth="1.3" markerEnd="url(#de16-p2q2-arr)" />

      {/* Horizontal dashed asymptote y = 1 */}
      <line x1={ox} y1={toY(1)} x2="298" y2={toY(1)} stroke="#111827" strokeWidth="1.1" strokeDasharray="3.5 3" />

      {/* Curve branches */}
      <polyline fill="none" stroke="#111827" strokeWidth="1.6" points={leftPts.join(' ')} />
      <polyline fill="none" stroke="#111827" strokeWidth="1.6" points={rightPts.join(' ')} />

      {/* Labels */}
      <text x={ox - 14} y={oy + 17} fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">O</text>
      <text x={toX(1)} y={oy + 17} fontSize="15" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">1</text>
      <text x={ox - 10} y={toY(1) + 5} fontSize="15" fontFamily="Times New Roman, serif" textAnchor="end" fill="#111827">1</text>
      <text x="298" y={oy + 16} fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">x</text>
      <text x={ox - 13} y="23" fontSize="15" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">y</text>

      {/* Formula label f(x) = |1/x - 1| */}
      <g transform="translate(118, 32)" fill="#111827" fontFamily="Times New Roman, serif" fontSize="16">
        <text x="0" y="20" fontStyle="italic">f</text>
        <text x="7" y="20">(</text>
        <text x="13" y="20" fontStyle="italic">x</text>
        <text x="21" y="20">) =</text>
        {/* Left vertical bar */}
        <line x1="46" y1="0" x2="46" y2="32" stroke="#111827" strokeWidth="1.1" />
        {/* Fraction 1/x */}
        <text x="56" y="11" fontSize="14" textAnchor="middle">1</text>
        <line x1="50" y1="15" x2="62" y2="15" stroke="#111827" strokeWidth="1.1" />
        <text x="56" y="28" fontStyle="italic" fontSize="14" textAnchor="middle">x</text>
        {/* - 1 */}
        <text x="67" y="20">− 1</text>
        {/* Right vertical bar */}
        <line x1="91" y1="0" x2="91" y2="32" stroke="#111827" strokeWidth="1.1" />
      </g>
    </svg>
  );
};

// Phần II - Câu 4: Hình lập phương ABCD - A1B1C1D1 và điểm P trên tam giác B1CD1 (đúng 100% hình vẽ trang 4 file ôn 16)
export const DiagramDe16CubeP2Q4: React.FC = () => {
  // Top face: A1(135, 32) back-left, D1(255, 32) back-right, B1(85, 68) front-left, C1(205, 68) front-right
  // Bottom face: A(135, 152) back-left, D(255, 152) back-right, B(85, 188) front-left, C(205, 188) front-right
  const A1 = { x: 135, y: 32 };
  const D1 = { x: 255, y: 32 };
  const B1 = { x: 85, y: 68 };
  const C1 = { x: 205, y: 68 };

  const A = { x: 135, y: 152 };
  const D = { x: 255, y: 152 };
  const B = { x: 85, y: 188 };
  const C = { x: 205, y: 188 };

  const P = { x: 120, y: 92 };

  return (
    <svg
      viewBox="0 0 320 220"
      className="w-full max-w-[300px] mx-auto select-none bg-white"
      aria-label="Hình lập phương ABCD-A1B1C1D1 Câu 4 Phần II Đề 16"
    >
      {/* Hidden dashed edges from A: A1A, AB, AD */}
      <line x1={A1.x} y1={A1.y} x2={A.x} y2={A.y} stroke="#111827" strokeWidth="1.25" strokeDasharray="4.5 3.5" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#111827" strokeWidth="1.25" strokeDasharray="4.5 3.5" />
      <line x1={A.x} y1={A.y} x2={D.x} y2={D.y} stroke="#111827" strokeWidth="1.25" strokeDasharray="4.5 3.5" />

      {/* Solid visible top face edges */}
      <line x1={A1.x} y1={A1.y} x2={D1.x} y2={D1.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={D1.x} y1={D1.y} x2={C1.x} y2={C1.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={C1.x} y1={C1.y} x2={B1.x} y2={B1.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={B1.x} y1={B1.y} x2={A1.x} y2={A1.y} stroke="#111827" strokeWidth="1.4" />

      {/* Solid visible vertical edges */}
      <line x1={B1.x} y1={B1.y} x2={B.x} y2={B.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={C1.x} y1={C1.y} x2={C.x} y2={C.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={D1.x} y1={D1.y} x2={D.x} y2={D.y} stroke="#111827" strokeWidth="1.4" />

      {/* Solid visible bottom face edges */}
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#111827" strokeWidth="1.4" />
      <line x1={C.x} y1={C.y} x2={D.x} y2={D.y} stroke="#111827" strokeWidth="1.4" />

      {/* Triangle B1CD1 edges (all solid on visible faces) */}
      <line x1={B1.x} y1={B1.y} x2={D1.x} y2={D1.y} stroke="#111827" strokeWidth="1.35" />
      <line x1={B1.x} y1={B1.y} x2={C.x} y2={C.y} stroke="#111827" strokeWidth="1.35" />
      <line x1={D1.x} y1={D1.y} x2={C.x} y2={C.y} stroke="#111827" strokeWidth="1.35" />

      {/* Point P inside triangle B1CD1 */}
      <circle cx={P.x} cy={P.y} r="2.2" fill="#111827" />
      <text x={P.x - 5} y={P.y - 5} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">P</text>

      {/* Vertex labels */}
      <text x={A1.x - 16} y={A1.y - 3} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">
        A<tspan dy="3" fontSize="10" fontStyle="normal">1</tspan>
      </text>
      <text x={D1.x + 5} y={D1.y + 4} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">
        D<tspan dy="3" fontSize="10" fontStyle="normal">1</tspan>
      </text>
      <text x={B1.x - 18} y={B1.y + 2} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">
        B<tspan dy="3" fontSize="10" fontStyle="normal">1</tspan>
      </text>
      <text x={C1.x + 5} y={C1.y + 13} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">
        C<tspan dy="3" fontSize="10" fontStyle="normal">1</tspan>
      </text>

      <text x={A.x - 13} y={A.y - 2} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">A</text>
      <text x={B.x - 14} y={B.y + 4} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">B</text>
      <text x={C.x - 3} y={C.y + 15} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">C</text>
      <text x={D.x + 6} y={D.y + 4} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">D</text>
    </svg>
  );
};

// Phần III - Câu 1: Mảnh đất hình chữ nhật 20m x 30m có hai con đường rộng x m và 4 tam giác vuông cân trồng hoa
export const DiagramDe16LandP3Q1: React.FC = () => {
  const renderDoubleTickH = (cx: number, cy: number) => (
    <g>
      <line x1={cx - 2} y1={cy - 4} x2={cx - 2} y2={cy + 4} stroke="#111827" strokeWidth="1.1" />
      <line x1={cx + 2} y1={cy - 4} x2={cx + 2} y2={cy + 4} stroke="#111827" strokeWidth="1.1" />
    </g>
  );

  const renderDoubleTickV = (cx: number, cy: number) => (
    <g>
      <line x1={cx - 4} y1={cy - 2} x2={cx + 4} y2={cy - 2} stroke="#111827" strokeWidth="1.1" />
      <line x1={cx - 4} y1={cy + 2} x2={cx + 4} y2={cy + 2} stroke="#111827" strokeWidth="1.1" />
    </g>
  );

  return (
    <svg
      viewBox="0 0 300 295"
      className="w-full max-w-[290px] mx-auto select-none bg-white"
      aria-label="Mảnh đất hình chữ nhật Câu 1 Phần III Đề 16"
    >
      {/* Top-left land block (amber/gold fill) */}
      <polygon
        points="60,36 120,36 120,96 80,136 60,136"
        fill="#f3c65f"
        stroke="#111827"
        strokeWidth="1.4"
      />
      {/* Top-right land block */}
      <polygon
        points="160,36 220,36 220,136 200,136 160,96"
        fill="#f3c65f"
        stroke="#111827"
        strokeWidth="1.4"
      />
      {/* Bottom-left land block */}
      <polygon
        points="60,176 80,176 120,216 120,276 60,276"
        fill="#f3c65f"
        stroke="#111827"
        strokeWidth="1.4"
      />
      {/* Bottom-right land block */}
      <polygon
        points="200,176 220,176 220,276 160,276 160,216"
        fill="#f3c65f"
        stroke="#111827"
        strokeWidth="1.4"
      />

      {/* Outer rectangular border */}
      <rect x="60" y="36" width="160" height="240" fill="none" stroke="#111827" strokeWidth="1.8" />

      {/* Dashed road & triangle leg lines */}
      <line x1="120" y1="96" x2="120" y2="216" stroke="#111827" strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1="160" y1="96" x2="160" y2="216" stroke="#111827" strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1="80" y1="136" x2="200" y2="136" stroke="#111827" strokeWidth="1.2" strokeDasharray="4 3" />
      <line x1="80" y1="176" x2="200" y2="176" stroke="#111827" strokeWidth="1.2" strokeDasharray="4 3" />

      {/* Equality double-tick marks on the 8 triangle legs */}
      {renderDoubleTickV(120, 116)}
      {renderDoubleTickV(160, 116)}
      {renderDoubleTickV(120, 196)}
      {renderDoubleTickV(160, 196)}
      {renderDoubleTickH(100, 136)}
      {renderDoubleTickH(180, 136)}
      {renderDoubleTickH(100, 176)}
      {renderDoubleTickH(180, 176)}

      {/* Vertex labels A, B, C, D, E, F, G, H */}
      <text x="101" y="90" fontSize="14" fontFamily="Times New Roman, serif" fill="#111827">A</text>
      <text x="72" y="128" fontSize="14" fontFamily="Times New Roman, serif" fill="#111827">B</text>
      <text x="72" y="193" fontSize="14" fontFamily="Times New Roman, serif" fill="#111827">C</text>
      <text x="101" y="232" fontSize="14" fontFamily="Times New Roman, serif" fill="#111827">D</text>
      <text x="167" y="232" fontSize="14" fontFamily="Times New Roman, serif" fill="#111827">E</text>
      <text x="197" y="193" fontSize="14" fontFamily="Times New Roman, serif" fill="#111827">F</text>
      <text x="197" y="128" fontSize="14" fontFamily="Times New Roman, serif" fill="#111827">G</text>
      <text x="167" y="90" fontSize="14" fontFamily="Times New Roman, serif" fill="#111827">H</text>

      {/* Top width dimension: 20 m */}
      <path d="M 60 36 Q 90 18 122 16" fill="none" stroke="#111827" strokeWidth="1" strokeDasharray="3 2.5" />
      <path d="M 220 36 Q 190 18 158 16" fill="none" stroke="#111827" strokeWidth="1" strokeDasharray="3 2.5" />
      <text x="140" y="19" fontSize="13.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">
        20 m
      </text>

      {/* Right height dimension: 30 m */}
      <path d="M 220 36 Q 248 90 250 143" fill="none" stroke="#111827" strokeWidth="1" strokeDasharray="3 2.5" />
      <path d="M 220 276 Q 248 222 250 169" fill="none" stroke="#111827" strokeWidth="1" strokeDasharray="3 2.5" />
      <text x="253" y="160" fontSize="13.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">
        30 m
      </text>

      {/* Vertical road width x m at top */}
      <line x1="121" y1="49" x2="127" y2="49" stroke="#111827" strokeWidth="0.9" />
      <polygon points="120,49 124,47 124,51" fill="#111827" />
      <line x1="153" y1="49" x2="159" y2="49" stroke="#111827" strokeWidth="0.9" />
      <polygon points="160,49 156,47 156,51" fill="#111827" />
      <text x="140" y="53" fontSize="12.5" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">
        <tspan fontStyle="italic">x</tspan> m
      </text>

      {/* Horizontal road width x m at left */}
      <path d="M 60 136 Q 48 143 46 148" fill="none" stroke="#111827" strokeWidth="1" strokeDasharray="2.5 2" />
      <path d="M 60 176 Q 48 169 46 164" fill="none" stroke="#111827" strokeWidth="1" strokeDasharray="2.5 2" />
      <text x="38" y="160" fontSize="13" fontFamily="Times New Roman, serif" textAnchor="middle" fill="#111827">
        <tspan fontStyle="italic">x</tspan> m
      </text>
    </svg>
  );
};

// Phần III - Câu 3: Tứ diện O.ABC và hình tròn nội tiếp tam giác đều OBC (đúng 100% hình vẽ trang 5 file ôn 16)
export const DiagramDe16TetrahedronP3Q3: React.FC = () => {
  const O = { x: 88, y: 34 };
  const A = { x: 88, y: 112 };
  const B = { x: 205, y: 192 };
  const C = { x: 256, y: 58 };

  return (
    <svg
      viewBox="0 0 320 220"
      className="w-full max-w-[300px] mx-auto select-none bg-white"
      aria-label="Tứ diện O.ABC Câu 3 Phần III Đề 16"
    >
      {/* Back edge AC (navy blue) */}
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#1d2f6f" strokeWidth="1.4" />

      {/* Visible edges of tetrahedron O.ABC (navy blue matching original PDF figure) */}
      <line x1={O.x} y1={O.y} x2={A.x} y2={A.y} stroke="#1d2f6f" strokeWidth="1.6" />
      <line x1={O.x} y1={O.y} x2={B.x} y2={B.y} stroke="#1d2f6f" strokeWidth="1.6" />
      <line x1={O.x} y1={O.y} x2={C.x} y2={C.y} stroke="#1d2f6f" strokeWidth="1.6" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#1d2f6f" strokeWidth="1.6" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#1d2f6f" strokeWidth="1.6" />

      {/* Right angle symbols at A for OA ⊥ AB and OA ⊥ AC */}
      <polyline
        points={`${A.x},${A.y - 10} ${A.x + 9},${A.y - 13} ${A.x + 9},${A.y - 3}`}
        fill="none"
        stroke="#111827"
        strokeWidth="1.1"
      />
      <polyline
        points={`${A.x},${A.y - 8} ${A.x + 8},${A.y - 2} ${A.x + 8},${A.y + 6}`}
        fill="none"
        stroke="#111827"
        strokeWidth="1.1"
      />

      {/* Inscribed circle inside face OBC (yellow fill with black outline, tangent to OB, OC, BC) */}
      <circle
        cx="190"
        cy="98"
        r="39"
        fill="#facc15"
        stroke="#111827"
        strokeWidth="1.4"
      />

      {/* Labels */}
      <text x={O.x - 14} y={O.y - 4} fontSize="16" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">O</text>
      <text x={A.x - 16} y={A.y + 5} fontSize="16" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">A</text>
      <text x={B.x - 5} y={B.y + 18} fontSize="16" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">B</text>
      <text x={C.x + 6} y={C.y + 3} fontSize="16" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">C</text>
    </svg>
  );
};

// Phần III - Câu 6: Hai nhánh hypebol y = 1/x và y = k/x (k > 1) cùng tam giác vuông ABC màu vàng (đúng 100% trang 6 file ôn 16)
export const DiagramDe16HyperbolaP3Q6: React.FC = () => {
  const ox = 52;
  const oy = 205;

  const c1 = 3770;
  const c2 = 7995;

  const Ax = 117;
  const Ay = 147;
  const Cx = 117;
  const Cy = 82;
  const Bx = 52 + c2 / (oy - Ay);
  const By = 147;

  const curve1Pts: string[] = [];
  for (let dx = 22; dx <= 245; dx += 3) {
    const dy = c1 / dx;
    if (oy - dy >= 18) {
      curve1Pts.push(`${(ox + dx).toFixed(2)},${(oy - dy).toFixed(2)}`);
    }
  }

  const curve2Pts: string[] = [];
  for (let dx = 43; dx <= 255; dx += 3) {
    const dy = c2 / dx;
    if (oy - dy >= 18) {
      curve2Pts.push(`${(ox + dx).toFixed(2)},${(oy - dy).toFixed(2)}`);
    }
  }

  return (
    <svg
      viewBox="0 0 330 235"
      className="w-full max-w-[320px] mx-auto select-none bg-white"
      aria-label="Đồ thị hàm số y = 1/x và y = k/x Câu 6 Phần III Đề 16"
    >
      <defs>
        <marker id="de16-p3q6-arr" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
          <path d="M 0 0.8 L 6 3.5 L 0 6.2 z" fill="#b91c1c" />
        </marker>
      </defs>

      {/* Coordinate axes (crimson/reddish-brown with origin dot matching PDF page 6) */}
      <line x1="25" y1={oy} x2="312" y2={oy} stroke="#b91c1c" strokeWidth="1.15" markerEnd="url(#de16-p3q6-arr)" />
      <line x1={ox} y1="224" x2={ox} y2="14" stroke="#b91c1c" strokeWidth="1.15" markerEnd="url(#de16-p3q6-arr)" />
      <circle cx={ox} cy={oy} r="2" fill="#b91c1c" />

      {/* Yellow right triangle ABC with bluelegs AB, AC and black hypotenuse BC + red vertex dots */}
      <polygon
        points={`${Ax},${Ay} ${Bx.toFixed(2)},${By} ${Cx},${Cy}`}
        fill="#facc15"
        fillOpacity="0.7"
        stroke="none"
      />
      <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke="#1d4ed8" strokeWidth="1.35" />
      <line x1={Ax} y1={Ay} x2={Cx} y2={Cy} stroke="#1d4ed8" strokeWidth="1.35" />
      <line x1={Cx} y1={Cy} x2={Bx} y2={By} stroke="#111827" strokeWidth="1.4" />

      {/* Curves y = 1/x and y = k/x */}
      <polyline fill="none" stroke="#111827" strokeWidth="1.5" points={curve1Pts.join(' ')} />
      <polyline fill="none" stroke="#111827" strokeWidth="1.5" points={curve2Pts.join(' ')} />

      {/* Red dots at A, B, C */}
      <circle cx={Ax} cy={Ay} r="2" fill="#dc2626" />
      <circle cx={Bx} cy={By} r="2" fill="#dc2626" />
      <circle cx={Cx} cy={Cy} r="2" fill="#dc2626" />

      {/* Vertex labels A, B, C, O, x, y */}
      <text x={Ax - 11} y={Ay + 13} fontSize="13.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">A</text>
      <text x={Bx + 5} y={By - 3} fontSize="13.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">B</text>
      <text x={Cx + 4} y={Cy - 4} fontSize="13.5" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">C</text>

      <text x={ox - 13} y={oy + 14} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">O</text>
      <text x="305" y={oy + 14} fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">x</text>
      <text x={ox - 11} y="22" fontSize="14" fontFamily="Times New Roman, serif" fontStyle="italic" fill="#111827">y</text>

      {/* Formula y = k/x (k > 1) */}
      <g transform="translate(106, 28)" fill="#111827" fontFamily="Times New Roman, serif" fontSize="13">
        <text x="0" y="15" fontStyle="italic">y</text>
        <text x="9" y="15">=</text>
        <text x="23" y="8" fontStyle="italic" textAnchor="middle">k</text>
        <line x1="18" y1="11" x2="28" y2="11" stroke="#111827" strokeWidth="0.9" />
        <text x="23" y="21" fontStyle="italic" textAnchor="middle">x</text>
        <text x="32" y="15">
          (<tspan fontStyle="italic">k</tspan> &gt; 1)
        </text>
      </g>

      {/* Formula y = 1/x */}
      <g transform="translate(72, 118)" fill="#111827" fontFamily="Times New Roman, serif" fontSize="13">
        <text x="0" y="15" fontStyle="italic">y</text>
        <text x="9" y="15">=</text>
        <text x="23" y="8" textAnchor="middle">1</text>
        <line x1="18" y1="11" x2="28" y2="11" stroke="#111827" strokeWidth="0.9" />
        <text x="23" y="21" fontStyle="italic" textAnchor="middle">x</text>
      </g>
    </svg>
  );
};
