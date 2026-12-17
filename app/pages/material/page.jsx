import Container from "@/(components)/common/Container";
import Image from "next/image";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "হোয়াইট ২.৪ এফএম বালি",
    englishName: "White FM 2.4",
    size: "২.৪ মিমি",
    image: "/24.jpeg",
    description:
      "হোয়াইট ২.৪ এফএম (White FM 2.4) সাদা রঙের ফ্রেশ, কাদামুক্ত ও মাঝারি-মিহি দানার বাছাইকৃত বালি, যা মজবুত ঢালাই, গাঁথুনি ও প্লাস্টারসহ সব ধরনের কনস্ট্রাকশন কাজের জন্য উপযোগী এবং সঠিক মাপে সরাসরি সাইটে সরবরাহ করা হয়।",
  },
  {
    id: 2,
    name: "২.৫ এফএম বালি",
    englishName: "2.5 FM Coarse Sand",
    size: "২.৫ মিমি",
    image: "/2.5.jpeg",
    description:
      "২.৫ এফএম (2.5 FM) মোটা বালি মজবুত ঢালাই ও কনস্ট্রাকশন কাজের জন্য কাদামুক্ত, ঝরঝরে ও বাছাইকৃত বালি, যা ছাদ ঢালাই, কলাম, বিম এবং ফাউন্ডেশন ও বেসের কাজে ব্যবহারের উপযোগী।",
  },
  {
    id: 3,
    name: "হোয়াইট ব্রাউন ২.৬ এফএম বালি",
    englishName: "White Brown FM 2.6",
    size: "২.৬ মিমি",
    image: "/2.6.jpeg",
    description:
      "হোয়াইট ব্রাউন ২.৬ এফএম (White Brown FM 2.6) বালি কাদামুক্ত, ঝরঝরে ও বড় দানার বাছাইকৃত মোটা বালি, যা মজবুত ছাদ ঢালাই, কলাম, বিম এবং ভারী ফাউন্ডেশন ও কনস্ট্রাকশন কাজের জন্য উপযোগী।",
  },
  {
    id: 4,
    name: "ব্রাউন ২.৭ এফএম বালি",
    englishName: "Brown FM 2.7",
    size: "২.৭ মিমি",
    image: "/2.7.jpeg",
    description:
      "ব্রাউন ২.৭ এফএম (Brown 2.7) সবচেয়ে জনপ্রিয়, কাদামুক্ত ও মোটা দানার বাছাইকৃত বালি, যা মজবুত ঢালাই ও কলামের কাজের জন্য একদম উপযুক্ত এবং সঠিক মাপে সরাসরি সাইটে সরবরাহ করা হয়।",
  },
  {
    id: 5,
    name: "গোল্ডেন ২.৪ এফএম বালি",
    englishName: "Golden FM 2.4",
    size: "২.৪ মিমি",
    image: "/2.4g.jpeg",
    description:
      "গোল্ডেন ২.৪ এফএম (Golden FM 2.4) পঞ্চগড়ের সোনালি রঙের কাদামুক্ত ও ঝরঝরে বালি (পঞ্চগড়ে এই রঙের বালি এর চেয়ে বেশি মোটা হয় না), যা ঢালাই ও কনস্ট্রাকশন কাজের জন্য উপযোগী এবং সঠিক মাপে সরাসরি সাইটে সরবরাহ করা হয়।",
  },
];

export default function Page() {
  const whatsappNumber = "01723290809";

  const whatsappLink = (message) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <section
      id="stone-products"
      className="bg-[#0f1727] py-16 text-white sm:py-20 lg:py-24"
    >
      <Container>
        {/* Section heading */}
        <div className="mx-auto mb-10 max-w-3xl pt-5 text-center sm:mb-14">
          <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-bold text-blue-400">
            আমাদের পাথর সংগ্রহ
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            মানসম্মত বালু পাথর
            <span className="mt-2 block text-blue-400">
              আপনার নির্মাণের নির্ভরযোগ্য উপকরণ
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
            বাড়ি, ভবন, রাস্তা ও অন্যান্য নির্মাণ প্রকল্পের জন্য বিভিন্ন ধরনের
            স্টোন চিপস ও পাথর সম্পর্কে জানুন। আপনার কাজ অনুযায়ী পণ্যের সাইজ ও
            সরবরাহের তথ্য জানতে আমাদের সাথে যোগাযোগ করুন।
          </p>
        </div>

        {/* Product cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#111a2b] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-blue-500/60 hover:shadow-xl hover:shadow-blue-950/20"
            >
              {/* Product image */}
              {/* Product image */}
              <div className="relative h-56 overflow-hidden bg-slate-800 sm:h-64">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority={product.id === 1}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-blue-500 px-3 py-1.5 text-xs font-bold text-white shadow">
                  {product.size}
                </span>
              </div>

              {/* Product details */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  {product.englishName}
                </p>

                <h3 className="mt-2 text-xl font-extrabold leading-snug text-white sm:text-2xl">
                  {product.name}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {product.description}
                </p>

                {/* WhatsApp product inquiry */}
                <Link
                  href={whatsappLink(
                    `আসসালামু আলাইকুম, আমি ${product.name} সম্পর্কে জানতে চাই। পণ্যের সাইজ, মূল্য ও ডেলিভারির তথ্য জানাবেন।`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center rounded-xl bg-blue-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  মূল্য জানতে যোগাযোগ করুন
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 rounded-2xl border border-slate-700 bg-[#111a2b] px-5 py-8 text-center sm:mt-14 sm:px-8 sm:py-10">
          <h3 className="text-2xl font-bold text-white sm:text-3xl">
            আপনার প্রকল্পের জন্য পাথর খুঁজছেন?
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            পাথরের সাইজ, পরিমাণ, বর্তমান মূল্য ও ডেলিভারির তথ্য জানতে Tiger
            Supplier-এর সাথে যোগাযোগ করুন।
          </p>

          <Link
            href={whatsappLink(
              "আসসালামু আলাইকুম, আমি বালু পাথরের মূল্য ও সরবরাহ সম্পর্কে জানতে চাই।",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex rounded-xl bg-blue-500 px-6 py-3 font-bold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-400"
          >
            WhatsApp-এ যোগাযোগ করুন
          </Link>
        </div>
      </Container>
    </section>
  );
}
