"use client";

import { GalleryForm } from "@/components/admin/GalleryForm";
import { useGallery } from "@/contexts/GalleryContext";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function AdminEditarGalleryPage() {
  const params = useParams();
  const id = params?.id as string;
  const { getGalleryItem, loading } = useGallery();

  const item = getGalleryItem(id);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F3EA] flex items-center justify-center p-8">
        <span className="text-xs font-semibold text-[#756F67]">
          Carregando registro da galeria...
        </span>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-[#F7F3EA] flex flex-col items-center justify-center gap-3 p-8">
        <span className="text-base font-bold text-[#222222]">
          Registro não encontrado
        </span>
        <p className="text-xs text-[#756F67]">
          O registro informado não existe ou foi removido.
        </p>
        <Link
          href="/admin/galeria"
          className="px-4 py-2 rounded-lg bg-[#f8ba01] text-[#121212] text-xs font-bold border-2 border-[#121212]"
        >
          Voltar para a Galeria
        </Link>
      </div>
    );
  }

  return <GalleryForm initialItem={item} />;
}
