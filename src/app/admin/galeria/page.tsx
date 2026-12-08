import { GalleryManagementView } from "@/components/admin/GalleryManagementView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gerenciar Galeria - Painel Zambô",
};

export default function AdminGalleryPage() {
  return <GalleryManagementView />;
}
