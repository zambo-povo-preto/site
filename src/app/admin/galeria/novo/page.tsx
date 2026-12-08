import { GalleryForm } from "@/components/admin/GalleryForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Novo Registro na Galeria - Painel Zambô",
};

export default function AdminNovoGalleryPage() {
  return <GalleryForm />;
}
