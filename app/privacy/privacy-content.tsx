"use client";

import React from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const privacySections = [
  {
    title: "Information We Collect",
    content: "We collect personal data you provide directly to us, such as your name, billing address, email, store URLs, and payment credentials. We also automatically gather device information, IP logs, and system metrics during storefront administration."
  },
  {
    title: "How We Use Your Data",
    content: "We utilize collected information to maintain your multi-tenant stores, process recurring payments, coordinate courier logistics API endpoints, send automated text messages, and provide developer tools to scale conversion rates."
  },
  {
    title: "Data Protection & Security",
    content: "We run advanced tokenized encryption schemas across relational databases. Multi-tenant customer accounts are logically isolated, preventing unauthorized leaks, server vulnerabilities, or data intersections."
  },
  {
    title: "Third-Party Sharing & APIs",
    content: "We never lease, sell, or rent your database records to marketing firms. We only forward essential logistics payload data to delivery providers (courier partners you connect) and other processors you explicitly enable, so orders can be fulfilled."
  },
  {
    title: "ChatGPT Connection (Beta)",
    content: "If you choose to connect your store to ChatGPT, you approve the connection yourself on a SoftuneBD page, and it is tied to your store only. While connected, ChatGPT can read your store's products, categories, sale events, store settings, sales totals and orders (customer name only), and can make the changes you ask for: store design, homepage text, products, categories, sale events and images. It cannot see customer phone numbers, fraud data, payment or billing details, and it cannot delete data, issue refunds or change order status. What ChatGPT reads is processed by OpenAI under your own agreement with OpenAI, not by SoftuneBD. On our side we store a record of the connection (kept as secure hashes, never your ChatGPT password), a history of the changes made through it so you can undo them, a log of requests for troubleshooting and abuse prevention, and any images you save, which are stored in your store's media library like any other upload. You can disconnect at any time from your SoftuneBD dashboard; access stops immediately, and the connection records can be deleted on request to support@softunebd.com."
  },
  {
    title: "What We Keep After Deletion",
    content: "When an account or a store is deleted, for example a store whose free month ended without payment, we remove the store from the web, along with its orders, customer records and uploaded files. We keep the account holder's name, email and phone number, and the details used to build the store: its name and address, theme and settings, contact and business details, About, FAQ and policy pages, page content, categories, products and sale events, and how many orders and customers it had. We keep this so that those details can be used again if you come back, and so that the free month is given only once. We do not keep passwords, connected payment or courier keys, or your shoppers' personal details in this record. You can ask us to erase it at any time by emailing support@softunebd.com."
  },
  {
    title: "Your Rights & Access Options",
    content: "Under GDPR, CCPA, and global data privacy acts, you retain full rights to request logs of your stored data, rectify catalog records, revoke tracking consent, or completely purge your store's database files. How to request data deletion: To delete your data, including your store data or any data from your interactions with Softune on Facebook or Messenger, email support@softunebd.com with the subject \"Data Deletion Request\" and include your store name or Facebook name. We will delete your data within 30 days and confirm by email."
  }
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[var(--color-canvas)]">
        {/* Hero Section */}
        <div className="relative pt-12 pb-14 px-5 text-center overflow-hidden bg-[var(--color-canvas)] rounded-b-[4rem] border-b-[6px] border-[var(--color-surface)] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)]">
          <div className="pointer-events-none absolute inset-0 bg-dot-grid [mask-image:radial-gradient(ellipse_at_20%_40%,transparent_0%,black_60%)]" />
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-[var(--color-brand)]/10 to-transparent" />

          {/* Hero Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 mx-auto mb-4 flex max-w-fit items-center gap-2.5 rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] p-1.5 pr-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
          >
            <div className="relative flex size-6 items-center justify-center rounded-full bg-[var(--color-brand)]/10">
              <span className="absolute inset-0 animate-ping rounded-full bg-[var(--color-brand)]/15" style={{ animationDuration: "2s" }} />
              <ShieldCheck className="size-3.5 text-[var(--color-brand)]" />
            </div>
            <span className="text-[14px] font-semibold tracking-tight text-[var(--color-ink)]">
              Data Protection
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative z-10 text-4xl md:text-6xl font-black tracking-tight text-[var(--color-ink)] mb-6 flex justify-center items-center flex-wrap gap-x-2 gap-y-3"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Privacy
            <span className="relative inline-block px-3 py-1 mx-1">
              <span className="absolute inset-0 -rotate-2 rounded-lg bg-[var(--color-brand)] shadow-sm" />
              <em className="relative not-italic text-white">Policy</em>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="relative z-10 text-[16px] md:text-lg text-[var(--color-muted)] font-medium max-w-2xl mx-auto leading-relaxed"
          >
            Your trust is our foundation. Learn how we collect, protect, and handle your merchant and customer data responsibly.
          </motion.p>
        </div>

        {/* Content Section */}
        <section className="py-24 max-w-3xl mx-auto px-5 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative bg-[var(--color-surface)] border border-[var(--color-line)] rounded-[32px] p-8 md:p-12 text-left overflow-hidden shadow-sm"
          >
            {/* Background Dots */}
            <div className="pointer-events-none absolute top-0 right-0 w-1/3 h-1/3 bg-dot-grid-dense [mask-image:radial-gradient(circle_at_top_right,black_0%,transparent_80%)] opacity-30" />

            <div className="relative z-10 space-y-10">
              <div className="border-b border-[var(--color-line)] pb-6">
                <p className="text-[14px] font-bold text-[var(--color-brand)] uppercase tracking-wider mb-2">Effective Date: November 26, 2026</p>
                <p className="text-[15.5px] leading-relaxed text-[var(--color-muted)] font-medium">
                  At SoftuneBD, we respect your privacy and are committed to protecting the personal data of our store owners, partners, and visitors.
                </p>
              </div>

              {privacySections.map((sec, i) => (
                <div key={i} className="space-y-3">
                  <h2 className="flex items-center gap-3 text-lg font-bold text-[var(--color-ink)]">
                    <span className="flex size-6 items-center justify-center rounded-full bg-[var(--color-brand)] text-white text-[12px] font-extrabold shadow-sm">
                      {i + 1}
                    </span>
                    {sec.title}
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[var(--color-muted)] font-medium pl-9">
                    {sec.content}
                  </p>
                </div>
              ))}

              <div className="bg-[var(--color-canvas)] border border-[var(--color-line)] rounded-2xl p-6 mt-8">
                <p className="text-[14.5px] text-[var(--color-muted)] font-semibold leading-relaxed">
                  Have questions about your data or wish to request database deletion? Contact our team at{" "}
                  <a href="/support/contact" className="text-[var(--color-brand)] font-bold hover:underline transition-all">
                    Privacy Operations
                  </a>.
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  );
}
