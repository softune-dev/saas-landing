import { StructuredData } from "@/components/structured-data";
import { breadcrumbSchema } from "@/lib/schema";
import { pageSeo } from "@/lib/seo";
import SuppliersPage from "./suppliers-content";

export const metadata = pageSeo({
  title: "For Dropshipping Suppliers",
  description:
    "Supply products to online shops across Bangladesh. Apply early to SoftuneBD's dropshipping supplier list.",
  path: "/suppliers",
});

export default function Page() {
  return (
    <>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "For Suppliers", path: "/suppliers" },
        ])}
      />
      <SuppliersPage />
    </>
  );
}
