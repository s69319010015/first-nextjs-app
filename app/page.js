import Link from "next/link";

const features = [
  { icon: "🎨", title: "ออกแบบ Responsive", detail: "หน้าเว็บแสดงผลสวยงามทั้งบนมือถือ แท็บเล็ต และคอมพิวเตอร์" },
  { icon: "⚡", title: "รวดเร็วด้วย Next.js", detail: "สร้างหน้าเว็บที่เซิร์ฟเวอร์ โหลดเร็ว และค้นหาเจอบน Google" },
  { icon: "🐳", title: "พัฒนาด้วย Docker", detail: "สภาพแวดล้อมเหมือนกันทุกเครื่อง พร้อมจัดการเวอร์ชันด้วย Git" },
];

export default function Home() {
  return (
    <>
      {/* Hero Section: 1 คอลัมน์บนมือถือ → 2 คอลัมน์ตั้งแต่ md */}
      <section className="bg-linear-to-b from-blue-50 to-slate-50">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="text-center md:text-left">
            <p className="mb-3 font-semibold text-brand">สวัสดีครับ 👋 ผมชื่อ</p>
	          <img
	          src="images/NarisThongjaroen.png"
	          alt="สมชาย ใจดี - Front-End Developer"
	          className="mb-4 h-auto max-w-full md:max-w-md"
	          />
	          <p className="mb-8 text-lg text-slate-600">
	          นักศึกษา ปวส. สาขาเทคโนโลยีสารสนเทศ ที่หลงใหลการสร้างเว็บไซต์ที่สวยงามและใช้งานง่าย
	          </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link href="/services" className="rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">
                ดูบริการของฉัน
              </Link>
              <Link href="/contact" className="rounded-lg border border-slate-300 px-6 py-3 font-semibold hover:bg-white">
                ติดต่อฉัน
              </Link>
            </div>
          </div>

          {/* ภาพจำลองหน้าจอเว็บไซต์ สร้างจาก div + Tailwind ล้วน ไม่ต้องใช้ไฟล์รูป */}
          <div className="mx-auto w-full max-w-md rounded-2xl">
            <a
             href="https://endfield.gryphline.com/"
             target="_blank"
             rel="noopener noreferrer"
             className="block"
             >
              <img
                src="images/arknights-enmin.gif"
                alt="enmin"
               className="mx-auto w-full max-w-md rounded-2xl object-cover"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Features: 1 คอลัมน์บนมือถือ → 2 ตั้งแต่ sm → 3 ตั้งแต่ lg */}
      <section aria-labelledby="features-title" className="mx-auto max-w-6xl px-4 py-16">
        <h2 id="features-title" className="mb-10 text-center text-3xl font-bold">
          สิ่งที่ผมกำลังเรียนรู้
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <article key={item.title} className="rounded-xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-3 text-3xl">{item.icon}</div>
              <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
              <p className="text-slate-600">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}