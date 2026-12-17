import type { Metadata } from "next";
import { Explorer } from "./explorador";
import "./directorio.css";

export const metadata: Metadata = {
  title: "Directorio de apoyos | Encuentra Tu Apoyo",
  description: "Encuentra servicios, beneficios y orientación en Chile por tipo de apoyo, edad y región.",
};

export default function DirectoryPage() {
  const model = process.env.CHINCHIA_OLLAMA_MODEL?.trim();
  return <Explorer localModelEnabled={Boolean(model && !/cloud|https?:/i.test(model))} />;
}
