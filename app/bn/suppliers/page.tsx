import { StructuredData } from "@/components/structured-data";
import { breadcrumbSchema } from "@/lib/schema";
import { pageSeo } from "@/lib/seo";
import SuppliersPage from "@/app/suppliers/suppliers-content";

export const metadata = pageSeo({
  title: "ড্রপশিপিং সাপ্লায়ারদের জন্য",
  description:
    "বাংলাদেশের অনলাইন শপগুলোতে পণ্য সরবরাহ করুন। SoftuneBD-এর ড্রপশিপিং সাপ্লায়ার তালিকায় আগে থেকেই আবেদন করুন।",
  path: "/bn/suppliers",
  lang: "bn",
});

export default function BanglaSuppliersPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "হোম", path: "/bn" },
          { name: "সাপ্লায়ারদের জন্য", path: "/bn/suppliers" },
        ])}
      />
      <SuppliersPage locale="bn" />
    </>
  );
}
