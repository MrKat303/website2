import type { Metadata } from "next";
import "./site.css";

export const metadata: Metadata = {
  title: "Encuentra Tu Apoyo | Directorio de apoyos en Chile",
  description: "Un punto de partida para conocer los apoyos para personas neurodivergentes, personas con discapacidad, sus familias y cuidadores en Chile.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-CL"><body>{children}</body></html>;
}
