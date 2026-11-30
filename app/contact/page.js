import Link from 'next/link';

export default function Contact() {
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 text-slate-800">
      <main className="max-w-2xl mx-auto">
        {/* แถบเมนูนำทาง */}
        <nav className="flex items-center gap-6 border-b border-slate-200 pb-4 mb-8 text-sm font-medium">
          <Link
            href="/"
            className="text-slate-500 hover:text-slate-900 transition-colors"
          >
            หน้าแรก
          </Link>
          <Link
            href="/about"
            className="text-slate-500 hover:text-slate-900 transition-colors"
          >
            ไปหน้าเกี่ยวกับฉัน
          </Link>
          <Link
            href="/contact"
            className="text-blue-600 font-semibold border-b-2 border-blue-600 pb-4 -mb-[-17px]"
          >
            ติดต่อฉัน
          </Link>
        </nav>

        {/* การ์ดข้อมูลการติดต่อ */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              ช่องทางการติดต่อ
            </h1>
            <p className="text-slate-500 mt-1 text-sm sm:text-base">
              สามารถติดต่อสอบถาม หรือติดตามผลงานของฉันได้ตามช่องทางด้านล่างนี้
            </p>
          </div>

          <div className="space-y-4">
            {/* อีเมล */}
            <a
              href="mailto:69319010015@bncc.ac.th"
              className="group flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/40 transition-all"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  อีเมล
                </p>
                <p className="text-sm sm:text-base font-medium text-slate-900 truncate group-hover:text-blue-600 transition-colors">
                  69319010015@bncc.ac.th
                </p>
              </div>
              <span className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all">
                &rarr;
              </span>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/s69319010015"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-slate-800 hover:bg-slate-50 transition-all"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                  GitHub
                </p>
                <p className="text-sm sm:text-base font-medium text-slate-900 truncate group-hover:text-slate-700 transition-colors">
                  github.com/s69319010015
                </p>
              </div>
              <span className="text-slate-400 group-hover:text-slate-800 group-hover:translate-x-1 transition-all">
                &rarr;
              </span>
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}