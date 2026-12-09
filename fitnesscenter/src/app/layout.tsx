import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { AppProvider } from "@/lib/store";
import { PhoneFrame } from "@/components/ui/Screen";

export const metadata: Metadata = {
  title: "Fitness Center · Gym-Pilates",
  description: "Tu gimnasio, siempre contigo. Rutinas, clases, progreso y cuotas de Fitness Center Gym-Pilates.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#e7effc",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <AppProvider>
          <PhoneFrame>{children}</PhoneFrame>
        </AppProvider>
      </body>
    </html>
  );
}
