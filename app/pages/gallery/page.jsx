
import Container from "@/(components)/common/Container";
import Image from "next/image";
import Link from "next/link";

const galleryImages = [
  {
    id: "01",
    src: "/24.jpeg",
    title: "হোয়াইট ২.৪ এফএম বালি",
    subtitle: "WHITE FM 2.4",
    size: "২.৪ মিমি",
    description:
      "হোয়াইট ২.৪ এফএম (White FM 2.4) সাদা রঙের ফ্রেশ, কাদামুক্ত ও মাঝারি-মিহি দানার বাছাইকৃত বালি, যা মজবুত ঢালাই, গাঁথুনি ও প্লাস্টারসহ সব ধরনের কনস্ট্রাকশন কাজের জন্য উপযোগী এবং সঠিক মাপে সরাসরি সাইটে সরবরাহ করা হয়।",
    tag: "সাদা বালি",
  },
  {
    id: "02",
    src: "/2.5.jpeg",
    title: "২.৫ এফএম বালি",
    subtitle: "2.5 FM COARSE SAND",
    size: "২.৫ মিমি",
    description:
      "২.৫ এফএম (2.5 FM) মোটা বালি মজবুত ঢালাই ও কনস্ট্রাকশন কাজের জন্য কাদামুক্ত, ঝরঝরে ও বাছাইকৃত বালি, যা ছাদ ঢালাই, কলাম, বিম এবং ফাউন্ডেশন ও বেসের কাজে ব্যবহারের উপযোগী।",
    tag: "মোটা দানার বালি",
  },
  {
    id: "03",
    src: "/2.6.jpeg",
    title: "হোয়াইট ব্রাউন ২.৬ এফএম বালি",
    subtitle: "WHITE BROWN FM 2.6",
    size: "২.৬ মিমি",
    description:
      "হোয়াইট ব্রাউন ২.৬ এফএম (White Brown FM 2.6) বালি কাদামুক্ত, ঝরঝরে ও বড় দানার বাছাইকৃত মোটা বালি, যা মজবুত ছাদ ঢালাই, কলাম, বিম এবং ভারী ফাউন্ডেশন ও কনস্ট্রাকশন কাজের জন্য উপযোগী।",
    tag: "হোয়াইট ব্রাউন বালি",
  },
  {
    id: "04",
    src: "/2.7.jpeg",
    title: "ব্রাউন ২.৭ এফএম বালি",
    subtitle: "BROWN FM 2.7",
    size: "২.৭ মিমি",
    description:
      "ব্রাউন ২.৭ এফএম (Brown 2.7) সবচেয়ে জনপ্রিয়, কাদামুক্ত ও মোটা দানার বাছাইকৃত বালি, যা মজবুত ঢালাই ও কলামের কাজের জন্য একদম উপযুক্ত এবং সঠিক মাপে সরাসরি সাইটে সরবরাহ করা হয়।",
    tag: "ব্রাউন বালি",
  },
  {
    id: "05",
    src: "/2.4g.jpeg",
    title: "গোল্ডেন ২.৪ এফএম বালি",
    subtitle: "GOLDEN FM 2.4",
    size: "২.৪ মিমি",
    description:
      "গোল্ডেন ২.৪ এফএম (Golden FM 2.4) পঞ্চগড়ের সোনালি রঙের কাদামুক্ত ও ঝরঝরে বালি (পঞ্চগড়ে এই রঙের বালি এর চেয়ে বেশি মোটা হয় না), যা ঢালাই ও কনস্ট্রাকশন কাজের জন্য উপযোগী এবং সঠিক মাপে সরাসরি সাইটে সরবরাহ করা হয়।",
    tag: "গোল্ডেন বালি",
  },
];

const whatsappLink = (item) =>
  `https://wa.me/8801723290809?text=${encodeURIComponent(
    `আসসালামু আলাইকুম, আমি ${item.title} সম্পর্কে জানতে চাই। বালির সাইজ, মূল্য ও ডেলিভারির তথ্য জানাবেন।`
  )}`;

export default function GalleryPage() {
  return (
    <main
      id="gallery"
      className="relative min-h-screen overflow-hidden bg-[#080d18] py-16 text-white sm:py-20 lg:py-24"
    >
      {/* Background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-[45%] h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <Container>
        {/* Heading */}
        <div className="relative mb-10 grid gap-6 pt-5 sm:mb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-12">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

              <span className="text-xs font-bold tracking-[0.18em] text-cyan-300 sm:text-sm">
                TIGER SUPPLIER / SAND COLLECTION
              </span>
            </div>

            <h1 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              আমাদের বালুর
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-blue-600 bg-clip-text text-transparent">
                পণ্যের সংগ্রহ
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
              হোয়াইট, হোয়াইট ব্রাউন, ব্রাউন ও গোল্ডেন
              এফএম বালুসহ বিভিন্ন ধরনের বাছাইকৃত মানসম্মত
              বালি সম্পর্কে বিস্তারিত জানুন। আপনার নির্মাণ
              প্রকল্পের চাহিদা অনুযায়ী সঠিক বালি নির্বাচন করুন।
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-sm sm:p-6">
            <p className="text-xs font-bold tracking-[0.2em] text-cyan-300">
              QUALITY SAND COLLECTION
            </p>

            <p className="mt-3 text-lg font-bold leading-relaxed sm:text-xl">
              মানসম্মত বালি, সঠিক মাপ এবং নির্ভরযোগ্য সরবরাহ।
            </p>

            <div className="mt-5 h-px w-full bg-gradient-to-r from-cyan-400/70 via-blue-500/30 to-transparent" />

            <p className="mt-3 text-sm text-slate-500">
              EXPLORE OUR FIVE SAND PRODUCTS
            </p>
          </div>
        </div>

        {/* Five sand products */}
        <div className="relative grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {galleryImages.map((item, index) => (
            <article
              key={item.id}
              className="group relative min-w-0 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101827]/90 shadow-[0_12px_45px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_18px_50px_rgba(8,145,178,0.10)]"
            >
              <div className="grid h-full grid-cols-1 sm:grid-cols-[0.9fr_1.1fr]">

                {/* Product image */}
                <div className="relative min-h-[230px] overflow-hidden sm:min-h-[290px] lg:min-h-[310px]">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    priority={index < 2}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/80 via-transparent to-[#080d18]/20 sm:bg-gradient-to-r sm:from-transparent sm:via-transparent sm:to-[#101827]/70" />

                  {/* Product tag */}
                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#080d18]/75 px-3 py-2 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />

                    <span className="text-xs font-semibold text-white">
                      {item.tag}
                    </span>
                  </div>

                  {/* Product size */}
                  <span className="absolute bottom-4 left-4 rounded-lg border border-white/20 bg-[#080d18]/75 px-3 py-2 text-sm font-bold text-white backdrop-blur-md sm:bottom-5 sm:left-5">
                    {item.size}
                  </span>

                  {/* Product number */}
                  <span className="absolute bottom-4 right-4 text-4xl font-black tracking-tighter text-white/80 sm:bottom-5 sm:right-5 sm:text-5xl">
                    {item.id}
                  </span>

                  <div className="absolute right-0 top-0 h-12 w-12 border-r-2 border-t-2 border-cyan-400/60 opacity-0 transition duration-300 group-hover:opacity-100" />

                  <div className="absolute bottom-0 left-0 h-12 w-12 border-b-2 border-l-2 border-cyan-400/60 opacity-0 transition duration-300 group-hover:opacity-100" />
                </div>

                {/* Product details */}
                <div className="flex min-w-0 flex-col justify-center p-5 sm:p-5 md:p-6 lg:p-5 xl:p-6">
                  <p className="text-[10px] font-bold tracking-[0.16em] text-cyan-400 sm:text-[11px]">
                    {item.subtitle}
                  </p>

                  <h2 className="mt-3 text-xl font-extrabold leading-snug text-white transition-colors group-hover:text-cyan-300 sm:text-xl xl:text-2xl">
                    {item.title}
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>

                  {/* Product size and category */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="rounded-lg border border-cyan-400/20 bg-cyan-400/[0.07] px-3 py-1.5 text-xs font-semibold text-cyan-300">
                      সাইজ: {item.size}
                    </span>

                    <span className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300">
                      বাছাইকৃত বালি
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <span className="h-px w-8 bg-cyan-400 transition-all duration-300 group-hover:w-14" />

                    <span className="text-[10px] font-bold tracking-[0.16em] text-slate-500">
                      TIGER SUPPLIER
                    </span>
                  </div>

                  {/* WhatsApp inquiry */}
                  <Link
                    href={whatsappLink(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition duration-300 hover:-translate-y-0.5 hover:from-cyan-400 hover:to-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                  >
                    মূল্য জানতে যোগাযোগ করুন
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-[#111d30] via-[#101827] to-[#0c1422] p-6 sm:mt-14 sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border border-cyan-400/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -top-8 h-32 w-32 rounded-full border border-cyan-400/10"
          />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-cyan-300">
                LET'S BUILD SOMETHING GREAT
              </span>

              <h2 className="mt-3 text-2xl font-black leading-snug sm:text-3xl">
                আপনার নির্মাণ প্রকল্পের জন্য বালি খুঁজছেন?
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                হোয়াইট, ব্রাউন ও গোল্ডেন এফএম বালির সাইজ,
                পরিমাণ, বর্তমান মূল্য এবং ডেলিভারির তথ্য জানতে
                Tiger Supplier-এর সঙ্গে যোগাযোগ করুন।
              </p>
            </div>

            <Link
              href="https://wa.me/8801723290809?text=আসসালামু%20আলাইকুম%2C%20আমি%20বালির%20মূল্য%20ও%20সরবরাহ%20সম্পর্কে%20জানতে%20চাই।"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-950/30 transition duration-300 hover:-translate-y-0.5 hover:from-cyan-400 hover:to-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
            >
              WhatsApp-এ যোগাযোগ করুন
              <span aria-hidden="true" className="text-lg">
                →
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
