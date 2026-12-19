import "@fontsource-variable/instrument-sans/wdth.css";
import "./globals.css";
import Shell from "./components/Shell";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mr-abdullah.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abdullah Fahim",
    template: "%s | Abdullah Fahim",
  },
  description:
    "Personal website and portfolio of Abdullah Fahim. Selected works, projects, and contact information.",
  keywords: ["Abdullah Fahim", "Mohomed Fahim Abdullah", "Portfolio"],
  authors: [{ name: "Abdullah Fahim", url: siteUrl }],
  creator: "Abdullah Fahim",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Abdullah Fahim",
    description:
      "Personal website and portfolio of Abdullah Fahim. Selected works, projects, and contact information.",
    url: siteUrl,
    siteName: "Abdullah Fahim",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdullah Fahim",
    description:
      "Personal website and portfolio of Abdullah Fahim. Selected works, projects, and contact information.",
  },
};

export const viewport = {
  themeColor: "#141414",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-night" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("af-theme");if(t==="light")document.documentElement.dataset.theme="light"}catch(e){}`,
          }}
        />
      </head>
      <body className="grain min-h-screen font-sans antialiased">
        {/* If JS is off, never trap visitors behind the intro screen. */}
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}