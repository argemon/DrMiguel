import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/lora/wght.css";
import "@fontsource-variable/lora/wght-italic.css";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://drmiguel.vercel.app"),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Dr. Miguel Americo",
    title: "Dr. Miguel Americo | Psicoterapia online para adultos",
    description: "Conheça o atendimento com Dr. Miguel Americo, psicólogo (CRP 14/10288), especialista em Terapia Cognitivo-Comportamental.",
    url: "/",
    images: [{ url: "/images/miguel-share.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Dr. Miguel Americo sorrindo, de camisa branca." }],
  },
  title: "Dr. Miguel Americo | Psicólogo · TCC e atendimento online",
  description:
    "Psicoterapia online para adultos com Dr. Miguel Americo, CRP 14/10288. Terapia Cognitivo-Comportamental e práticas baseadas em evidências.",
};
export const viewport: Viewport = { themeColor: "#F7F6F2" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
