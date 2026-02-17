import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | EcoCommute BE",
  description: "Frequently asked questions about sustainable mobility in Belgium: trains, bike sharing, P+R, airport connections, and more.",
};

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
