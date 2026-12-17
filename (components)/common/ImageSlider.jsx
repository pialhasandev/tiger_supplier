
"use client";

import Slider from "react-slick";
import Image from "next/image";
import { useState } from "react";
import { Eye } from "lucide-react";

const products = [
  {
    id: 1,
    image: "/24.jpeg",
    category: "White FM 2.4",
    title: "হোয়াইট ২.৪ এফএম বালি",
    size: "২.৪ মিমি",
    description:
      "হোয়াইট ২.৪ এফএম (White FM 2.4) সাদা রঙের ফ্রেশ, কাদামুক্ত ও মাঝারি-মিহি দানার বাছাইকৃত বালি, যা মজবুত ঢালাই, গাঁথুনি ও প্লাস্টারসহ সব ধরনের কনস্ট্রাকশন কাজের জন্য উপযোগী এবং সঠিক মাপে সরাসরি সাইটে সরবরাহ করা হয়।",
  },
  {
    id: 2,
    image: "/2.5.jpeg",
    category: "2.5 FM Coarse Sand",
    title: "২.৫ এফএম বালি",
    size: "২.৫ মিমি",
    description:
      "২.৫ এফএম (2.5 FM) মোটা বালি মজবুত ঢালাই ও কনস্ট্রাকশন কাজের জন্য কাদামুক্ত, ঝরঝরে ও বাছাইকৃত বালি, যা ছাদ ঢালাই, কলাম, বিম এবং ফাউন্ডেশন ও বেসের কাজে ব্যবহারের উপযোগী।",
  },
  {
    id: 3,
    image: "/2.6.jpeg",
    category: "White Brown FM 2.6",
    title: "হোয়াইট ব্রাউন ২.৬ এফএম বালি",
    size: "২.৬ মিমি",
    description:
      "হোয়াইট ব্রাউন ২.৬ এফএম (White Brown FM 2.6) বালি কাদামুক্ত, ঝরঝরে ও বড় দানার বাছাইকৃত মোটা বালি, যা মজবুত ছাদ ঢালাই, কলাম, বিম এবং ভারী ফাউন্ডেশন ও কনস্ট্রাকশন কাজের জন্য উপযোগী।",
  },
  {
    id: 4,
    image: "/2.7.jpeg",
    category: "Brown FM 2.7",
    title: "ব্রাউন ২.৭ এফএম বালি",
    size: "২.৭ মিমি",
    description:
      "ব্রাউন ২.৭ এফএম (Brown 2.7) সবচেয়ে জনপ্রিয়, কাদামুক্ত ও মোটা দানার বাছাইকৃত বালি, যা মজবুত ঢালাই ও কলামের কাজের জন্য একদম উপযুক্ত এবং সঠিক মাপে সরাসরি সাইটে সরবরাহ করা হয়।",
  },
  {
    id: 5,
    image: "/2.4g.jpeg",
    category: "Golden FM 2.4",
    title: "গোল্ডেন ২.৪ এফএম বালি",
    size: "২.৪ মিমি",
    description:
      "গোল্ডেন ২.৪ এফএম (Golden FM 2.4) পঞ্চগড়ের সোনালি রঙের কাদামুক্ত ও ঝরঝরে বালি (পঞ্চগড়ে এই রঙের বালি এর চেয়ে বেশি মোটা হয় না), যা ঢালাই ও কনস্ট্রাকশন কাজের জন্য উপযোগী এবং সঠিক মাপে সরাসরি সাইটে সরবরাহ করা হয়।",
  },
];

export default function ImageSlider() {
  const [activeCategory, setActiveCategory] = useState("সবগুলো");

  const categories = ["সবগুলো", "বালু"];

  const filteredProducts =
    activeCategory === "সবগুলো" ? products : products;

  const whatsappLink = (product) =>
    `https://wa.me/8801723290809?text=${encodeURIComponent(
      `আসসালামু আলাইকুম, আমি ${product.title} সম্পর্কে জানতে চাই। পণ্যের সাইজ, মূল্য ও ডেলিভারির তথ্য জানাবেন।`
    )}`;

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: true,
    pauseOnHover: true,

    appendDots: (dots) => (
      <div className="!static mt-3">
        <ul className="m-0 flex items-center justify-center gap-1.5">
          {dots}
        </ul>
      </div>
    ),

    customPaging: () => (
      <button
        type="button"
        aria-label="স্লাইড দেখুন"
        className="!h-1.5 !w-1.5 !rounded-full !bg-[#34445f] !p-0"
      />
    ),

    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section
      id="products"
      className="min-h-screen bg-[#0e1727] px-4 py-12 text-white sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">

        {/* Section heading */}
        <div className="mb-5 max-w-md">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[1.5px] text-[#9bbcff]">
            আমাদের বালুর সংগ্রহ
          </p>

          <h2 className="max-w-[320px] text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
            নির্মাণের প্রতিটি ধাপে
            <br />
            মানসম্মত বাছাইকৃত বালি
          </h2>

          <p className="mt-3 max-w-lg text-xs leading-6 text-slate-300">
            হোয়াইট, ব্রাউন ও গোল্ডেন এফএম বালু থেকে
            আপনার নির্মাণ প্রকল্পের জন্য প্রয়োজনীয়
            মানসম্মত বালি সরাসরি সাইটে সরবরাহ করা হয়।
          </p>
        </div>

        {/* Category buttons */}
        <div className="mb-5 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition duration-300 ${
                activeCategory === category
                  ? "border-[#83aaff] bg-[#83aaff] text-[#0e1727]"
                  : "border-slate-600/60 bg-transparent text-slate-200 hover:border-[#83aaff] hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product slider */}
        <Slider
          {...settings}
          className="product-slider"
        >
          {filteredProducts.map((product) => (
            <div key={product.id} className="px-2 pb-2">
              <article className="group flex h-[390px] flex-col overflow-hidden rounded-xl border border-slate-600/50 bg-[#111b2c] transition duration-300 hover:border-[#83aaff]/60">

                {/* Product image */}
                <div className="relative h-[185px] shrink-0 overflow-hidden border-b border-slate-700/60 bg-[#182337]">

                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    priority={product.id === 1}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <span className="absolute left-2 top-2 rounded-md bg-[#76a5ff] px-2 py-1 text-[9px] font-bold text-white shadow">
                    {product.size}
                  </span>
                </div>

                {/* Product details */}
                <div className="flex min-h-0 flex-1 flex-col p-3">

                  <p className="mb-1 text-[10px] font-semibold text-[#83aaff]">
                    {product.category}
                  </p>

                  <h3 className="line-clamp-2 text-sm font-bold leading-5 text-slate-100">
                    {product.title}
                  </h3>

                  <p className="mt-2 line-clamp-4 text-[10px] leading-5 text-slate-400">
                    {product.description}
                  </p>

                  {/* WhatsApp buttons */}
                  <div className="mt-auto flex items-center justify-between pt-3">

                    <a
                      href={whatsappLink(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-slate-200 transition hover:text-[#83aaff]"
                    >
                      মূল্য জানতে যোগাযোগ করুন
                    </a>

                    <a
                      href={whatsappLink(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${product.title} সম্পর্কে জানুন`}
                      title="বিস্তারিত জানতে"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0b1423] text-slate-300 transition hover:bg-[#83aaff] hover:text-[#0e1727]"
                    >
                      <Eye size={15} />
                    </a>

                  </div>
                </div>
              </article>
            </div>
          ))}
        </Slider>

        {/* Bottom WhatsApp CTA */}
        <div className="mt-10 rounded-xl border border-slate-700 bg-[#111b2c] px-5 py-7 text-center">
          <h3 className="text-xl font-bold text-white">
            আপনার প্রকল্পের জন্য বালি খুঁজছেন?
          </h3>

          <p className="mt-2 text-xs leading-6 text-slate-300">
            বালির সাইজ, পরিমাণ, বর্তমান মূল্য ও ডেলিভারির তথ্য জানতে
            Tiger Supplier-এর সাথে যোগাযোগ করুন।
          </p>

          <a
            href="https://wa.me/8801723290809?text=আসসালামু%20আলাইকুম%2C%20আমি%20বালির%20মূল্য%20ও%20সরবরাহ%20সম্পর্কে%20জানতে%20চাই।"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex rounded-lg bg-[#83aaff] px-6 py-3 text-sm font-bold text-[#0e1727] transition hover:bg-blue-300"
          >
            WhatsApp-এ যোগাযোগ করুন
          </a>
        </div>
      </div>

      {/* Slider styling */}
      <style jsx global>{`
        .product-slider .slick-dots li {
          width: 10px;
          height: 10px;
          margin: 0;
        }

        .product-slider .slick-dots li button {
          width: 10px;
          height: 10px;
          padding: 0;
          border-radius: 9999px;
          background: #34445f;
          opacity: 1;
        }

        .product-slider .slick-dots li button:before {
          display: none;
        }

        .product-slider .slick-dots li.slick-active button {
          background: #83aaff;
        }

        .product-slider .slick-prev,
        .product-slider .slick-next {
          z-index: 10;
        }

        .product-slider .slick-prev {
          left: -12px;
        }

        .product-slider .slick-next {
          right: -12px;
        }

        .product-slider .slick-prev:before,
        .product-slider .slick-next:before {
          color: #83aaff;
          font-size: 22px;
        }

        @media (max-width: 640px) {
          .product-slider .slick-prev {
            left: -8px;
          }

          .product-slider .slick-next {
            right: -8px;
          }
        }
      `}</style>
    </section>
  );
}
