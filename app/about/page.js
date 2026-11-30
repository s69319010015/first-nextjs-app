import Link from "next/link";

export default function About() {
  return (
    <main className="flex min-h-screen items-center bg-slate-50 px-6 py-16 font-sans text-slate-800">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        {/* ส่วน UI ด้านซ้าย */}
        <div className="flex flex-col items-start space-y-6 text-left">
          <span className="rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-700">
            About Me
          </span>

          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              เกี่ยวกับฉัน
            </h1>
            <p className="text-lg leading-relaxed text-slate-600">
              นักศึกษาระดับ ปวส. สาขาเทคโนโลยีสารสนเทศ
              <br />
              ที่ชอบทำอะไรแปลก ๆ
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-indigo-600 hover:shadow-md active:scale-95"
          >
            ← กลับหน้าแรก
          </Link>
        </div>

        {/* ส่วน GIF เดิม (ไม่ได้แก้ไข) */}
        <div aria-hidden="true" className="mx-auto w-full max-w-md rounded-2xl">
          <img
            src="/images/arknights-enmin.gif"
            alt="enmin"
            className="mx-auto w-full max-w-md rounded-2xl object-cover"
          />
        </div>
      </div>
    </main>
  );
}