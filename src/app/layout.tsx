import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Geovanna & Leonardo | 18 de Julho de 2026",
  description: "Estamos nos casando! Acompanhe nossa jornada e celebre conosco este momento especial.",
  keywords: ["casamento", "Geovanna", "Leonardo", "wedding", "2026"],
  openGraph: {
    title: "Geovanna & Leonardo | Nosso Casamento",
    description: "Estamos nos casando! 18 de Julho de 2026",
    images: ["/images/couple-2.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
