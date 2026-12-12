import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SupplierForm } from "./supplier-form";

const COPY = {
  en: {
    title: "Supply products to shops across Bangladesh",
    lead: "We're building dropshipping into SoftuneBD: shop owners list your products, sell them in their own store, and you fulfil the order. It isn't open yet. Apply now to be among the first suppliers we talk to.",
    how: "How we plan it to work",
    steps: [
      ["You list your products", "Your catalogue, wholesale prices and stock."],
      ["Shops sell them", "Store owners add your products and set their own selling price."],
      ["You ship the order", "The parcel goes to the shopper, and you're paid your wholesale price."],
    ],
    note: "This is the plan, not a finished product. Payment terms and fees will be agreed with early suppliers before anything goes live.",
  },
  bn: {
    title: "সারা বাংলাদেশের অনলাইন শপে পণ্য সরবরাহ করুন",
    lead: "আমরা SoftuneBD-তে ড্রপশিপিং যোগ করছি: শপের মালিকরা আপনার পণ্য তাদের দোকানে তুলবে, বিক্রি করবে, আর আপনি অর্ডার পাঠাবেন। এটি এখনো চালু হয়নি। প্রথম দিকের সাপ্লায়ার হতে এখনই আবেদন করুন।",
    how: "যেভাবে কাজ করবে বলে পরিকল্পনা",
    steps: [
      ["আপনি পণ্য তালিকা দেবেন", "আপনার পণ্য, পাইকারি দাম ও স্টক।"],
      ["শপগুলো বিক্রি করবে", "দোকান মালিকরা আপনার পণ্য যোগ করে নিজের বিক্রয় মূল্য ঠিক করবে।"],
      ["আপনি অর্ডার পাঠাবেন", "পার্সেল যাবে ক্রেতার কাছে, আর আপনি পাবেন আপনার পাইকারি দাম।"],
    ],
    note: "এটি পরিকল্পনা, এখনো তৈরি পণ্য নয়। কিছু চালু হওয়ার আগে প্রথম সাপ্লায়ারদের সাথে পেমেন্টের শর্ত ও ফি ঠিক করা হবে।",
  },
};

export default function SuppliersPage({ locale = "en" }: { locale?: "en" | "bn" }) {
  const c = COPY[locale];
  return (
    <>
      <Header locale={locale} />
      <main className="mx-auto max-w-7xl px-4 pt-32 pb-16 sm:px-5 md:px-8 md:pt-40 md:pb-28">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <h1 className="text-3xl leading-[1.2] font-extrabold tracking-tight text-[var(--color-ink)] sm:text-5xl sm:leading-[1.15]">
              {c.title}
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed font-medium text-[var(--color-muted)] sm:text-[17px]">
              {c.lead}
            </p>
            <h2 className="mt-10 text-lg font-extrabold text-[var(--color-ink)]">{c.how}</h2>
            <ol className="mt-4 flex flex-col gap-3">
              {c.steps.map(([title, desc], i) => (
                <li key={title} className="flex gap-4 rounded-[20px] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-brand)] text-sm font-bold text-white">
                    {(i + 1).toLocaleString(locale === "bn" ? "bn-BD" : "en-US")}
                  </span>
                  <span>
                    <span className="block text-[16px] font-bold text-[var(--color-ink)]">{title}</span>
                    <span className="mt-1 block text-[14px] leading-relaxed font-medium text-[var(--color-muted)]">{desc}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[13px] leading-relaxed text-[var(--color-muted)]">{c.note}</p>
          </div>
          <SupplierForm locale={locale} />
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
