import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Enxoval Davi Boaz",
  description: "Checklist familiar para organizar o enxoval do Davi Boaz.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const stars = Array.from({ length: 34 }, (_, index) => ({
    left: `${(index * 29) % 100}%`,
    duration: `${14 + (index % 9) * 2}s`,
    delay: `${-(index % 11) * 1.7}s`,
  }));

  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <div className="star-field" aria-hidden="true">
          {stars.map((star, index) => (
            <span
              key={index}
              style={{
                left: star.left,
                animationDuration: star.duration,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
        <div className="relative z-10 min-h-screen">{children}</div>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
