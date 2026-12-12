import { StructuredData } from "@/components/structured-data";
import { breadcrumbSchema } from "@/lib/schema";
import { pageSeo } from "@/lib/seo";
import InvestorsPage from "@/app/investors/investors-content";

export const metadata = pageSeo({
  title: "বিনিয়োগকারীদের জন্য",
  description:
    "SoftuneBD বাংলাদেশের ব্যবসার জন্য অনলাইন স্টোর সফটওয়্যার তৈরি করছে। কথা বলতে চাইলে যোগাযোগ করুন।",
  path: "/bn/investors",
  lang: "bn",
});

export default function BanglaInvestorsPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "হোম", path: "/bn" },
          { name: "বিনিয়োগকারীদের জন্য", path: "/bn/investors" },
        ])}
      />
      <InvestorsPage locale="bn" />
    </>
  );
}
