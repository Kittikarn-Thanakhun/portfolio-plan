import { University, ProgramStatus } from "@/app/types";

const statusConfig: Record<ProgramStatus, { label: string; dot: string; row: string }> = {
  normal: {
    label: "มีสิทธิ์สมัคร",
    dot: "bg-emerald-400",
    row: "border-l-emerald-400",
  },
  "maybe-ineligible": {
    label: "อาจหมดสิทธิ์",
    dot: "bg-amber-400",
    row: "border-l-amber-400",
  },
};

const UNIVERSITY_COLOR: Record<string, string> = {
  "KU":    "#1b5e20",
  "มศว":   "#c62828",
  "สจล.":  "#e65100",
  "จุฬา":  "#c2185b",
  "มธ.":   "#d84315",
};
const DEFAULT_COLOR = "#37474f";

interface Props {
  university: University;
}

export default function UniversityCard({ university }: Props) {
  const color = UNIVERSITY_COLOR[university.shortName ?? ""] ?? DEFAULT_COLOR;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4" style={{ backgroundColor: color }}>
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold shrink-0"
          style={{ backgroundColor: "rgba(255,255,255,0.18)", color: "#fff" }}
        >
          {university.shortName ?? university.name.slice(0, 2)}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-white font-bold text-base leading-tight truncate">
            {university.name}
          </h2>
          {university.location && (
            <p className="text-white/70 text-xs mt-0.5">{university.location}</p>
          )}
        </div>
        {university.tcasUrl && (
          <a
            href={university.tcasUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="ดูในระบบ TCAS"
            className="shrink-0 flex items-center gap-1 bg-white/20 hover:bg-white/35 text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            TCAS
          </a>
        )}
      </div>

      {/* University-level warning */}
      {university.universityNote && (
        <div className="mx-4 mt-3 flex items-start gap-2 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2">
          <span className="mt-0.5 text-amber-500 shrink-0">⚠️</span>
          <p className="text-amber-700 text-xs leading-snug">{university.universityNote}</p>
        </div>
      )}

      {/* Programs */}
      <div className="flex flex-col gap-2 px-4 py-3 flex-1">
        {university.programs.map((program, pIdx) => {
          const st = statusConfig[program.status];
          return (
            <div
              key={pIdx}
              className={`rounded-xl border border-gray-100 border-l-4 ${st.row} bg-gray-50 px-3.5 py-3 flex flex-col gap-2.5`}
            >
              {/* Status + name */}
              <div className="flex items-start gap-2">
                <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${st.dot}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-gray-800 font-semibold text-sm leading-snug">
                    {program.name}
                  </p>
                  <span
                    className={`inline-block mt-1 text-xs font-medium px-2 py-0.5 rounded-full ${
                      program.status === "normal"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {st.label}
                  </span>
                </div>
              </div>

              {/* Note */}
              {program.note && (
                <p className="text-xs text-gray-500 flex items-center gap-1 pl-4">
                  <span className="text-amber-400">⚠</span>
                  {program.note}
                </p>
              )}

              {/* Link */}
              <a
                href={program.url}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg text-white transition-opacity hover:opacity-80 active:opacity-60"
                style={{ backgroundColor: color }}
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                </svg>
                ดูประกาศ PDF
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
