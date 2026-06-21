import { Round } from "@/app/types";
import UniversityCard from "@/app/components/UniversityCard";

const rounds: Round[] = [
  {
    label: "รอบ 1 Portfolio",
    shortLabel: "รอบ 1",
    universities: [
      {
        name: "มหาวิทยาลัยเกษตรศาสตร์",
        shortName: "KU",
        location: "วิทยาเขตบางเขน",
        tcasUrl: "https://course.mytcas.com/programs/10020104220201A",
        programs: [
          {
            name: "โครงการช้างเผือก",
            url: "https://admission.ku.ac.th/media/announcements/2025/10/15/69_TCAS1_White_Elephant_1.1.pdf",
            note: "รายละเอียดโครงการอยู่ในหน้า 19 ของเอกสาร",
            status: "normal",
          },
          {
            name: "ส่งเสริมผู้มีความสามารถพิเศษทางวิทยาศาสตร์และเทคโนโลยี (ทุน)",
            url: "https://admission.ku.ac.th/media/announcements/2025/10/08/69_TCAS1_DPST-Sci_1.2.pdf",
            note: "อาจจะหมดสิทธิ์เพราะไม่ตรงเกณฑ์",
            status: "maybe-ineligible",
          },
          {
            name: "พัฒนาเครือข่ายองค์กรแห่งการเรียนรู้ด้านวิทยาศาสตร์สู่การต่อยอดระดับสากล",
            url: "https://admission.ku.ac.th/media/announcements/2025/10/02/69_TCAS1__STEAMs-Sci_1.1.pdf",
            note: "อาจจะหมดสิทธิ์เพราะไม่ตรงเกณฑ์",
            status: "maybe-ineligible",
          },
        ],
      },
      {
        name: "มหาวิทยาลัยศรีนครินทรวิโรฒ",
        shortName: "มศว",
        location: "ประสานมิตร",
        tcasUrl: "https://course.mytcas.com/programs/10090102220201A",
        programs: [
          {
            name: "โครงการผู้มีทักษะพิเศษ",
            url: "https://admission.swu.ac.th/file_staff_upload/file_news/4220241022024243.pdf",
            note: "รายละเอียดโครงการอยู่ในหน้า 119 ของเอกสาร",
            status: "normal",
          },
        ],
      },
      {
        name: "สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง",
        shortName: "สจล.",
        location: "ลาดกระบัง",
        tcasUrl: "https://course.mytcas.com/programs/10160105220201A",
        programs: [
          {
            name: "โครงการรับนักศึกษาพิเศษ TCAS รอบ 1",
            url: "https://www.reg.kmitl.ac.th/TCAS_old/news/files/2569_1_news1_4068_2025_09_08-10-28-52_8daba.pdf",
            status: "normal",
          },
          {
            name: "โครงการเรียนดี",
            url: "https://www.reg.kmitl.ac.th/TCAS_old/news/files/2569_1_news1_4068_2025_09_08-10-28-52_8daba.pdf",
            note: "อาจจะหมดสิทธิ์เพราะไม่ตรงเกณฑ์",
            status: "maybe-ineligible",
          },
          {
            name: "โครงการความสามารถพิเศษทางวิทยาศาสตร์",
            url: "https://www.reg.kmitl.ac.th/TCAS_old/news/files/2569_1_news1_4068_2025_09_08-10-28-52_8daba.pdf",
            status: "normal",
          },
          {
            name: "โครงการนักพัฒนามืออาชีพ",
            url: "https://www.reg.kmitl.ac.th/TCAS_old/news/files/2569_1_news1_4068_2025_09_08-10-28-52_8daba.pdf",
            note: "อาจจะหมดสิทธิ์เพราะไม่ตรงเกณฑ์",
            status: "maybe-ineligible",
          },
        ],
      },
      {
        name: "จุฬาลงกรณ์มหาวิทยาลัย",
        shortName: "จุฬา",
        location: "ปทุมวัน",
        tcasUrl: "https://course.mytcas.com/programs/10010123213501A",
        universityNote: "อาจจะหมดสิทธิ์ทุกโครงการ — กรุณาตรวจสอบเกณฑ์คุณสมบัติก่อนสมัคร",
        programs: [
          {
            name: "การรับนักเรียนวิทยาศาสตร์ด้วยวิธีพิเศษ",
            url: "https://admission.chula.ac.th/upload/adm_announce/file_245_1_2310.pdf",
            note: "รายละเอียดหน้า 10 · อาจหมดสิทธิ์เพราะไม่ตรงเกณฑ์",
            status: "maybe-ineligible",
          },
          {
            name: "โครงการพัฒนาอัจฉริยภาพทางวิทยาศาสตร์สำหรับเด็กและเยาวชน",
            url: "https://admission.chula.ac.th/upload/adm_announce/file_245_1_2310.pdf",
            note: "รายละเอียดหน้า 16",
            status: "normal",
          },
        ],
      },
      {
        name: "มหาวิทยาลัยธรรมศาสตร์",
        shortName: "มธ.",
        location: "รังสิต",
        tcasUrl: "https://course.mytcas.com/programs/10050209220201A",
        programs: [
          {
            name: "โครงการรับนักศึกษา TCAS รอบ 1",
            url: "https://www.tuadmissions.in.th/img/2025111008462947.pdf",
            note: "รายละเอียดโครงการอยู่ในหน้า 39 ของเอกสาร",
            status: "normal",
          },
        ],
      },
    ],
  },
  {
    label: "รอบ 2 Quota",
    shortLabel: "รอบ 2",
    universities: [
      {
        name: "มหาวิทยาลัยศรีนครินทรวิโรฒ",
        shortName: "มศว",
        location: "ประสานมิตร",
        tcasUrl: "https://course.mytcas.com/programs/10090102220201A",
        programs: [
          {
            name: "โครงการโรงเรียนในเขตพื้นที่มหาวิทยาลัยและปริมณฑล",
            url: "https://physicaltherapy.swu.ac.th/sites/default/files/2025-02/%E0%B8%A3%E0%B8%B2%E0%B8%A2%E0%B8%A5%E0%B8%B0%E0%B9%80%E0%B8%AD%E0%B8%B5%E0%B8%A2%E0%B8%94%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%A3%E0%B8%B1%E0%B8%9A%E0%B8%AA%E0%B8%A1%E0%B8%B1%E0%B8%84%E0%B8%A3%E0%B8%99%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%95%E0%B8%9B%E0%B8%A3%E0%B8%B4%E0%B8%8D%E0%B8%8D%E0%B8%B2%E0%B8%95%E0%B8%A3%E0%B8%B5%20TCAS%20%E0%B8%A3%E0%B8%AD%E0%B8%9A%E0%B8%97%E0%B8%B5%E0%B9%88%202%20Quota.pdf",
            note: "รายละเอียดโครงการอยู่ในหน้า 189 ของเอกสาร",
            status: "normal",
          },
        ],
      },
    ],
  },
];

const ROUND_STYLES = [
  { id: "round-1", accent: "#4f46e5", light: "#eef2ff", text: "#3730a3", tag: "📁" },
  { id: "round-2", accent: "#059669", light: "#ecfdf5", text: "#065f46", tag: "📋" },
];

const allPrograms = rounds.flatMap((r) => r.universities.flatMap((u) => u.programs));
const eligibleCount = allPrograms.filter((p) => p.status === "normal").length;
const checkCount = allPrograms.filter((p) => p.status === "maybe-ineligible").length;

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-(--font-sarabun)">
      {/* ===== HERO HEADER ===== */}
      <header className="bg-linear-to-br from-indigo-900 via-indigo-700 to-blue-600 text-white">
        <div className="max-w-5xl mx-auto px-5 pt-10 pb-8">
          <p className="text-indigo-300 text-sm font-medium tracking-widest uppercase mb-2">TCAS 2569</p>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-1">แผนการสมัคร</h1>
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight text-indigo-300 mb-6">มหาวิทยาลัย</h2>
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium">
              💻 วิทยาการคอมพิวเตอร์
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium">
              🎓 {rounds.length} รอบ
            </span>
          </div>

          {/* Round navigation tabs */}
          <div className="flex gap-2 flex-wrap">
            {rounds.map((r, i) => {
              const s = ROUND_STYLES[i];
              return (
                <a
                  key={r.label}
                  href={`#${s.id}`}
                  className="flex items-center gap-2 bg-white/15 hover:bg-white/25 border border-white/20 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors"
                >
                  <span>{s.tag}</span>
                  <span>{r.label}</span>
                  <span className="bg-white/20 rounded-full px-2 py-0.5 text-xs">
                    {r.universities.length} ม.
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Stats bar */}
        <div className="border-t border-white/10 bg-black/20">
          <div className="max-w-5xl mx-auto px-5 py-3 flex gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
              <span className="text-white/80">มีสิทธิ์สมัคร</span>
              <span className="font-bold text-white">{eligibleCount} โครงการ</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
              <span className="text-white/80">ต้องตรวจสอบ</span>
              <span className="font-bold text-white">{checkCount} โครงการ</span>
            </div>
          </div>
        </div>
      </header>

      {/* ===== ROUNDS ===== */}
      <main className="max-w-5xl mx-auto px-5 py-10 space-y-14">
        {rounds.map((round, rIdx) => {
          const s = ROUND_STYLES[rIdx] ?? ROUND_STYLES[0];
          const roundPrograms = round.universities.flatMap((u) => u.programs);
          const roundEligible = roundPrograms.filter((p) => p.status === "normal").length;
          const roundCheck = roundPrograms.filter((p) => p.status === "maybe-ineligible").length;

          return (
            <section key={round.label} id={s.id}>
              {/* Round heading */}
              <div
                className="flex items-center justify-between rounded-2xl px-5 py-4 mb-6"
                style={{ backgroundColor: s.light }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{s.tag}</span>
                  <div>
                    <h2 className="font-bold text-xl" style={{ color: s.text }}>
                      {round.label}
                    </h2>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {round.universities.length} มหาวิทยาลัย
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 text-sm text-right">
                  <div>
                    <p className="font-bold text-emerald-600">{roundEligible}</p>
                    <p className="text-gray-400 text-xs">มีสิทธิ์</p>
                  </div>
                  {roundCheck > 0 && (
                    <div>
                      <p className="font-bold text-amber-500">{roundCheck}</p>
                      <p className="text-gray-400 text-xs">ตรวจสอบ</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {round.universities.map((uni) => (
                  <UniversityCard key={`${round.label}-${uni.name}`} university={uni} />
                ))}
              </div>
            </section>
          );
        })}

        {/* ===== FOOTER NOTE ===== */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 text-center text-sm text-gray-400">
          ข้อมูลอ้างอิงจากประกาศอย่างเป็นทางการของแต่ละมหาวิทยาลัย · กรุณาตรวจสอบเกณฑ์และกำหนดการล่าสุดก่อนสมัคร
        </div>
      </main>
    </div>
  );
}
