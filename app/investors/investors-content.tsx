import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { InvestorForm } from "./investor-form";

const COPY = {
  en: {
    title: "Helping Bangladesh's sellers run a real online shop",
    lead: "Many businesses here still sell through social media messages and track orders by hand. SoftuneBD gives them their own store, with the payments and couriers they already use.",
    built: "What is already built",
    points: [
      ["Online store builder", "Ready designs, a visual editor and a free web address for every shop."],
      ["Local payments and delivery", "Cash on delivery, bKash, Nagad, SSLCommerz and courier booking."],
      ["AI help in Bangla", "Store setup and day-to-day help, for people who are not technical."],
    ],
    note: "This page is not an offer to sell shares or any other investment. It is only an invitation to get in touch.",
  },
  bn: {
    title: "বাংলাদেশের বিক্রেতাদের নিজের অনলাইন শপ চালাতে সাহায্য করছি",
    lead: "এখানে অনেক ব্যবসা এখনো সোশ্যাল মিডিয়ার মেসেজে বিক্রি করে এবং হাতে অর্ডারের হিসাব রাখে। SoftuneBD তাদের দেয় নিজের স্টোর, তাদের পরিচিত পেমেন্ট ও কুরিয়ারসহ।",
    built: "যা ইতিমধ্যে তৈরি",
    points: [
      ["অনলাইন স্টোর বিল্ডার", "তৈরি ডিজাইন, ভিজ্যুয়াল এডিটর এবং প্রতিটি শপের জন্য ফ্রি ওয়েব ঠিকানা।"],
      ["দেশীয় পেমেন্ট ও ডেলিভারি", "ক্যাশ অন ডেলিভারি, bKash, Nagad, SSLCommerz এবং কুরিয়ার বুকিং।"],
      ["বাংলায় AI সহায়তা", "স্টোর সেটআপ ও দৈনন্দিন সাহায্য, যারা টেকনিক্যাল নন তাদের জন্য।"],
    ],
    note: "এই পেজ কোনো শেয়ার বা বিনিয়োগ বিক্রির প্রস্তাব নয়। এটি শুধু যোগাযোগের আমন্ত্রণ।",
  },
};

export default function InvestorsPage({ locale = "en" }: { locale?: "en" | "bn" }) {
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
            <h2 className="mt-10 text-lg font-extrabold text-[var(--color-ink)]">{c.built}</h2>
            <ul className="mt-4 flex flex-col gap-3">
              {c.points.map(([title, desc]) => (
                <li key={title} className="rounded-[20px] border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
                  <span className="block text-[16px] font-bold text-[var(--color-ink)]">{title}</span>
                  <span className="mt-1 block text-[14px] leading-relaxed font-medium text-[var(--color-muted)]">{desc}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] leading-relaxed text-[var(--color-muted)]">{c.note}</p>
          </div>
          <InvestorForm locale={locale} />
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
