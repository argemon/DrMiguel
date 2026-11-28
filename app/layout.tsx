import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/inter/wght.css";
import "@fontsource-variable/lora/wght.css";
import "@fontsource-variable/lora/wght-italic.css";
import "./globals.css";
export const metadata: Metadata = {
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
