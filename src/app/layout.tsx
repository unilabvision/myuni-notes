import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Arimo, Geist_Mono, Syne } from "next/font/google";
import "./globals.css";

const arimo = Arimo({
  variable: "--font-arimo",
  subsets: ["latin", "latin-ext"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MyUNI Notes",
  description: "MyUNI Note LM — kaynaklı not defteri ve sohbet",
  icons: {
    icon: "/favicon.ico",
  },
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var dark = stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${arimo.variable} ${syne.variable} ${geistMono.variable} min-h-dvh bg-background text-foreground antialiased`}
      >
        <ClerkProvider
          afterSignOutUrl="/"
          appearance={{
            variables: {
              colorPrimary: "#990000",
              borderRadius: "0.5rem",
            },
            elements: {
              formButtonPrimary:
                "bg-[#990000] hover:bg-[#880000] text-white transition-colors",
              footerActionLink: "text-[#990000] hover:text-[#880000]",
            },
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
