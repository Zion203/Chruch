import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Newsreader,
  Hanken_Grotesk,
  Noto_Serif_Tamil,
  Noto_Sans_Tamil,
} from "next/font/google";
import "../styles/tokens.css";
import "../styles/base.css";
import "../styles/components.css";
import { AppProvider } from "@/components/AppProvider";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const notoSerifTamil = Noto_Serif_Tamil({
  variable: "--font-noto-serif-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const notoSansTamil = Noto_Sans_Tamil({
  variable: "--font-noto-sans-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const fontVars = [
  cormorant.variable,
  newsreader.variable,
  hanken.variable,
  notoSerifTamil.variable,
  notoSansTamil.variable,
].join(" ");

export const metadata: Metadata = {
  title: "CSI St. John's Church · Perungalathur",
  description:
    "Parish noticeboard for CSI St. John's Church, Perungalathur — events, service times, announcements and Bible verses in Tamil and English.",
  icons: {
    icon: "/mark.svg",
    apple: "/mark.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#F3F1EC",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before paint: set theme + language so there is no flash.
const bootstrap = `(function(){try{
var d=document.documentElement;
var t=localStorage.getItem('csi_stjohns_theme')||'system';
var dark=t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);
d.setAttribute('data-theme',dark?'dark':'light');
var l=localStorage.getItem('csi_stjohns_lang');if(l!=='en'&&l!=='ta')l='en';
d.setAttribute('data-lang',l);d.lang=l;
}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
      </head>
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
