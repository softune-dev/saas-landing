import { StructuredData } from "@/components/structured-data";
import { breadcrumbSchema } from "@/lib/schema";
import { pageSeo } from "@/lib/seo";
import InvestorsPage from "./investors-content";

export const metadata = pageSeo({
  title: "For Investors",
  description:
    "SoftuneBD is building online store software for businesses in Bangladesh. Get in touch if you'd like to talk.",
  path: "/investors",
});

export default function Page() {
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "For Investors", path: "/investors" },
        ])}
      />
      <InvestorsPage />
    </>
  );
}
