import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://harryfutcoder.github.io"),
  title: "Dongsheng Hou",
  icons: { icon: "data:," },
  description:
    "Dongsheng Hou's personal website and research portfolio in reinforcement learning, robot learning, information retrieval, and software engineering.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dongsheng Hou",
    description:
      "Research portfolio in reinforcement learning, robot learning, information retrieval, and software engineering.",
    url: "/",
    siteName: "Dongsheng Hou",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          let dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
          try {
            const saved = localStorage.getItem("theme");
            if (saved) dark = saved === "dark";
          } catch {}
          document.documentElement.classList.toggle("dark", dark);
        ` }} />
      </head>
      <body className={GeistSans.variable}>{children}</body>
    </html>
  );
}
