import { DiagramType } from '../types';

interface QuestionDiagramProps {
  type: DiagramType;
}

export function QuestionDiagram({ type }: QuestionDiagramProps) {
  if (type === 'snail_pathway') {
    return (
      <figure className="my-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 overflow-x-auto">
        <svg
          viewBox="0 0 680 215"
          className="w-full max-w-[660px] mx-auto h-auto"
          role="img"
          aria-label="Sơ đồ con đường chuyển hóa màu vỏ ốc Physa heterostropha"
        >
          {/* Allele & block annotations (top row) */}
          <text x="200" y="24" textAnchor="middle" fontSize="11.5" fill="#475569" fontWeight="500">
            Đồng hợp aa
          </text>
          <text x="275" y="24" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontWeight="600">
            Allele A
          </text>
          <text x="415" y="24" textAnchor="middle" fontSize="11.5" fill="#475569" fontWeight="500">
            Đồng hợp bb
          </text>
          <text x="490" y="24" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontWeight="600">
            Allele B
          </text>

          {/* Dashed arrows down */}
          <line x1="200" y1="32" x2="200" y2="75" stroke="#64748B" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="275" y1="32" x2="275" y2="54" stroke="#0F766E" strokeWidth="1.5" />
          <polygon points="275,60 271,52 279,52" fill="#0F766E" />
          <text x="275" y="74" textAnchor="middle" fontSize="12" fill="#0F766E" fontWeight="600">
            Enzyme A
          </text>

          <line x1="415" y1="32" x2="415" y2="75" stroke="#64748B" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="490" y1="32" x2="490" y2="54" stroke="#0F766E" strokeWidth="1.5" />
          <polygon points="490,60 486,52 494,52" fill="#0F766E" />
          <text x="490" y="74" textAnchor="middle" fontSize="12" fill="#0F766E" fontWeight="600">
            Enzyme B
          </text>

          {/* Red X marks blocking conversion */}
          <g stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round">
            <line x1="191" y1="78" x2="209" y2="96" />
            <line x1="209" y1="78" x2="191" y2="96" />
            <line x1="406" y1="78" x2="424" y2="96" />
            <line x1="424" y1="78" x2="406" y2="96" />
          </g>

          {/* Main pathway row */}
          <rect x="65" y="76" width="84" height="32" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="107" y="96" textAnchor="middle" fontSize="13" fill="#0F172A" fontWeight="600">
            Chất I
          </text>

          <line x1="149" y1="92" x2="287" y2="92" stroke="#334155" strokeWidth="2" />
          <polygon points="294,92 285,87 285,97" fill="#334155" />

          <rect x="298" y="76" width="84" height="32" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="340" y="96" textAnchor="middle" fontSize="13" fill="#0F172A" fontWeight="600">
            Chất II
          </text>

          <line x1="382" y1="92" x2="520" y2="92" stroke="#334155" strokeWidth="2" />
          <polygon points="527,92 518,87 518,97" fill="#334155" />

          <rect x="531" y="76" width="84" height="32" rx="6" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.5" />
          <text x="573" y="96" textAnchor="middle" fontSize="13" fill="#78350F" fontWeight="600">
            Chất III
          </text>

          {/* Down arrows to snail phenotypes */}
          <line x1="107" y1="108" x2="107" y2="128" stroke="#64748B" strokeWidth="1.5" />
          <polygon points="107,134 103,126 111,126" fill="#64748B" />
          <line x1="340" y1="108" x2="340" y2="128" stroke="#64748B" strokeWidth="1.5" />
          <polygon points="340,134 336,126 344,126" fill="#64748B" />
          <line x1="573" y1="108" x2="573" y2="128" stroke="#92400E" strokeWidth="1.5" />
          <polygon points="573,134 569,126 577,126" fill="#92400E" />

          {/* White snail 1 */}
          <g transform="translate(62, 138)">
            <ellipse cx="48" cy="30" rx="34" ry="18" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.6" />
            <path d="M22,26 C35,8 65,10 72,26 C58,34 35,34 22,26 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.3" />
            <path d="M35,24 C42,16 55,17 59,24" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
            <path d="M14,32 C8,31 5,36 14,38 L30,38" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
            <text x="45" y="64" textAnchor="middle" fontSize="12" fill="#334155" fontWeight="500">
              Ốc vỏ trắng
            </text>
          </g>

          {/* White snail 2 */}
          <g transform="translate(295, 138)">
            <ellipse cx="48" cy="30" rx="34" ry="18" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.6" />
            <path d="M22,26 C35,8 65,10 72,26 C58,34 35,34 22,26 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.3" />
            <path d="M35,24 C42,16 55,17 59,24" fill="none" stroke="#94A3B8" strokeWidth="1.2" />
            <path d="M14,32 C8,31 5,36 14,38 L30,38" fill="none" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
            <text x="45" y="64" textAnchor="middle" fontSize="12" fill="#334155" fontWeight="500">
              Ốc vỏ trắng
            </text>
          </g>

          {/* Brown snail */}
          <g transform="translate(528, 138)">
            <ellipse cx="48" cy="30" rx="34" ry="18" fill="#92400E" stroke="#451A03" strokeWidth="1.6" />
            <path d="M22,26 C35,8 65,10 72,26 C58,34 35,34 22,26 Z" fill="#78350F" stroke="#451A03" strokeWidth="1.3" />
            <path d="M35,24 C42,16 55,17 59,24" fill="none" stroke="#D97706" strokeWidth="1.2" />
            <path d="M14,32 C8,31 5,36 14,38 L30,38" fill="none" stroke="#78350F" strokeWidth="1.6" strokeLinecap="round" />
            <text x="45" y="64" textAnchor="middle" fontSize="12" fill="#78350F" fontWeight="600">
              Ốc vỏ nâu
            </text>
          </g>
        </svg>
        <figcaption className="mt-2 text-center text-xs text-slate-500">
          Con đường chuyển hóa tổng hợp sắc tố vỏ ở loài ốc Physa heterostropha
        </figcaption>
      </figure>
    );
  }

  // karyotype_xo: 22 normal autosome pairs + single X chromosome circled in red
  const rows: { items: { label: string; h: number; color: string; isSex?: boolean }[] }[] = [
    {
      items: [
        { label: '1', h: 36, color: '#38BDF8' },
        { label: '2', h: 35, color: '#38BDF8' },
        { label: '3', h: 32, color: '#38BDF8' },
        { label: '4', h: 30, color: '#60A5FA' },
        { label: '5', h: 29, color: '#60A5FA' },
      ],
    },
    {
      items: [
        { label: '6', h: 27, color: '#94A3B8' },
        { label: '7', h: 26, color: '#94A3B8' },
        { label: '8', h: 25, color: '#94A3B8' },
        { label: '9', h: 24, color: '#94A3B8' },
        { label: '10', h: 23, color: '#94A3B8' },
        { label: '11', h: 22, color: '#94A3B8' },
        { label: '12', h: 21, color: '#94A3B8' },
      ],
    },
    {
      items: [
        { label: '13', h: 20, color: '#FB7185' },
        { label: '14', h: 19, color: '#FB7185' },
        { label: '15', h: 18, color: '#FB7185' },
        { label: '16', h: 17, color: '#F472B6' },
        { label: '17', h: 16, color: '#F472B6' },
        { label: '18', h: 15, color: '#F472B6' },
      ],
    },
    {
      items: [
        { label: '19', h: 13, color: '#E11D48' },
        { label: '20', h: 13, color: '#E11D48' },
        { label: '21', h: 11, color: '#BE123C' },
        { label: '22', h: 11, color: '#BE123C' },
        { label: 'X -', h: 24, color: '#DC2626', isSex: true },
      ],
    },
  ];

  const ChromatidPair = ({ h, color }: { h: number; color: string }) => {
    const cy = h * 0.4;
    return (
      <g>
        <path
          d={`M-2.2,0 Q0,${cy} -2.2,${h} M2.2,0 Q0,${cy} 2.2,${h}`}
          stroke={color}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    );
  };

  return (
    <figure className="my-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 overflow-x-auto">
      <svg
        viewBox="0 0 600 285"
        className="w-full max-w-[540px] mx-auto h-auto"
        role="img"
        aria-label="Sơ đồ bộ nhiễm sắc thể người thiếu một nhiễm sắc thể giới tính (X -)"
      >
        {rows.map((row, rowIdx) => {
          const yBase = 24 + rowIdx * 66;
          const totalCols = row.items.length;
          const colGap = rowIdx === 0 ? 102 : 76;
          const startX = rowIdx === 0 ? 96 : rowIdx === 1 ? 72 : rowIdx === 2 ? 108 : 112;

          return (
            <g key={rowIdx}>
              {row.items.map((item, colIdx) => {
                const cx = startX + colIdx * colGap + (rowIdx === 0 && colIdx >= 3 ? 24 : 0);
                const yTop = yBase + (36 - item.h);

                if (item.isSex) {
                  return (
                    <g key={item.label} transform={`translate(${cx + 18}, ${yTop})`}>
                      {/* Red highlight ellipse matching PDF diagram */}
                      <ellipse
                        cx="4"
                        cy={item.h / 2 + 5}
                        rx="36"
                        ry="26"
                        fill="#FEF2F2"
                        fillOpacity="0.65"
                        stroke="#DC2626"
                        strokeWidth="2"
                      />
                      <g transform="translate(-8, 0)">
                        <ChromatidPair h={item.h} color={item.color} />
                      </g>
                      <text
                        x="18"
                        y={item.h / 2 + 6}
                        textAnchor="middle"
                        fontSize="16"
                        fill="#DC2626"
                        fontWeight="700"
                      >
                        −
                      </text>
                      <text
                        x="4"
                        y={item.h + 21}
                        textAnchor="middle"
                        fontSize="12"
                        fill="#DC2626"
                        fontWeight="700"
                      >
                        X −
                      </text>
                    </g>
                  );
                }

                return (
                  <g key={item.label} transform={`translate(${cx}, ${yTop})`}>
                    <g transform="translate(-8, 0)">
                      <ChromatidPair h={item.h} color={item.color} />
                    </g>
                    <g transform="translate(8, 0)">
                      <ChromatidPair h={item.h} color={item.color} />
                    </g>
                    <text
                      x="0"
                      y={item.h + 15}
                      textAnchor="middle"
                      fontSize="11.5"
                      fill="#334155"
                      fontWeight="600"
                      className="tabular-nums"
                    >
                      {item.label}
                    </text>
                  </g>
                );
              })}
              {/* keep unused var silent */}
              {totalCols < 0 && null}
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-center text-xs text-slate-500">
        Bộ nhiễm sắc thể người (22 cặp NST thường và 1 chiếc NST giới tính X duy nhất)
      </figcaption>
    </figure>
  );
}
