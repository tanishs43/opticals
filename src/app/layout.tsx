import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vistara Opticals — See Beyond | Premium Eyewear & Precision Lenses",
  description:
    "Experience a clearer, sharper and wider world with Vistara Opticals. Handcrafted contemporary eyewear, prescription lenses, and bespoke optical care.",
  keywords: [
    "Vistara Opticals",
    "premium eyewear",
    "optical frames",
    "prescription glasses",
    "sunglasses",
    "blue-light lenses",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen flex flex-col bg-[#FAF7F4] text-[#101C32] selection:bg-[#101C32] selection:text-[#FAF7F4]">
        {children}
      </body>
    </html>
  );
}
