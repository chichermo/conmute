"use client";

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/ui/PageHeader";

type FAQItem = { q: string; a: string };

export default function FAQPage() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const faqs: FAQItem[] = mounted
    ? [
        {
          q: t("faq.q1"),
          a: t("faq.a1"),
        },
        {
          q: t("faq.q2"),
          a: t("faq.a2"),
        },
        {
          q: t("faq.q3"),
          a: t("faq.a3"),
        },
        {
          q: t("faq.q4"),
          a: t("faq.a4"),
        },
        {
          q: t("faq.q5"),
          a: t("faq.a5"),
        },
        {
          q: t("faq.q6"),
          a: t("faq.a6"),
        },
      ]
    : [];

  if (!mounted) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-teal-500 border-t-transparent" />
        <p className="mt-4 text-slate-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="page-container space-y-8">
      <PageHeader
        title={t("faq.title")}
        subtitle={t("faq.subtitle")}
      />
      <section className="page-section rounded-2xl border border-slate-700/90 bg-[#141820] p-6 shadow-xl sm:p-10 divide-y divide-slate-700/80">
        {faqs.map((faq, i) => (
          <details
            key={i}
            open={openIndex === i}
          >
            <summary
              onClick={(e) => {
                e.preventDefault();
                setOpenIndex(openIndex === i ? null : i);
              }}
              className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-semibold text-slate-100 transition-colors hover:text-teal-400 [&::-webkit-details-marker]:hidden"
            >
              <span>{faq.q}</span>
              <span
                className={`block shrink-0 text-slate-400 transition-transform ${openIndex === i ? "rotate-180" : ""}`}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </summary>
            <div className="pb-5 pl-0 text-slate-300 leading-relaxed">
              {faq.a}
            </div>
          </details>
        ))}
      </section>
    </div>
  );
}
