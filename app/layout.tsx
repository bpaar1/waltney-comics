import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Waltney Comics — Vol. I, No. 1",
    template: "%s · Waltney Comics",
  },
  description:
    "Waltney Comics is an independent broadsheet of comic-strip fiction — weapons-grade quirk, printed weekly for the curious and the contrarian.",
  applicationName: "Waltney Comics",
  authors: [{ name: "The Editors" }],
  keywords: [
    "Waltney Comics",
    "independent comics",
    "Shefflington",
    "newspaper comics",
  ],
  openGraph: {
    title: "Waltney Comics — Vol. I, No. 1",
    description:
      "An independent broadsheet of comic-strip fiction. Weapons-grade quirk, printed weekly.",
    siteName: "Waltney Comics",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Waltney Comics",
    description:
      "An independent broadsheet of comic-strip fiction. Weapons-grade quirk, printed weekly.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={fontVariables}>{children}</body>
    </html>
  );
}
