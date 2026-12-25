import type { Metadata } from "next";
import { Inter, Newsreader, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "create-base-backend — Express 5 API Scaffolder",
  description:
    "Interactive CLI initializer for scalable Node.js & Express 5 APIs in TypeScript or JavaScript, with swappable PostgreSQL/MongoDB repositories, Redis/RabbitMQ/Kafka event buses, BullMQ, Prometheus, Swagger, and CI.",
};

const initThemeScript = `
(function() {
  try {
    var p = localStorage.getItem('cbb-theme-palette') || 'parchment';
    var m = localStorage.getItem('cbb-theme-mode') || 'light';
    var valid = ['parchment','ink','sage','harbor'];
    if (valid.indexOf(p) === -1) p = 'parchment';
    if (m !== 'light' && m !== 'dark') m = 'light';
    document.documentElement.setAttribute('data-theme', p);
    document.documentElement.setAttribute('data-mode', m);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="parchment"
      data-mode="light"
      suppressHydrationWarning
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initThemeScript }} />
      </head>
      <body className="min-h-screen font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
