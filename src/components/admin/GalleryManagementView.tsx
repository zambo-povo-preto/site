"use client";

import { Breadcrumbs } from "@/components/admin/Breadcrumbs";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { useGallery } from "@/contexts/GalleryContext";
import type { GalleryItem } from "@/types/gallery";
import {
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

export function GalleryManagementView() {
  const { items, loading, deleteGalleryItem, refreshGallery } = useGallery();

  const [search, setSearch] = useState("");
  const [accentFilter, setAccentFilter] = useState("all");
  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return items.filter((item) => {
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.date.toLowerCase().includes(q) ||
        (item.location && item.location.toLowerCase().includes(q));

      const matchAccent =
        accentFilter === "all" || item.accentColor === accentFilter;

      return matchSearch && matchAccent;
    });
  }, [items, search, accentFilter]);

  const handleDeleteConfirm = async () => {
    if (deleteTarget) {
      await deleteGalleryItem(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#222222] pb-16">
      {/* ── Top Bar ── */}
      <div className="px-4 sm:px-8 lg:px-12 pt-7">
        <div className="max-w-7xl mx-auto flex flex-col gap-3">
          <Breadcrumbs
            items={[
              { label: "Painel", href: "/admin" },
              { label: "Galeria" },
            ]}
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <div className="flex flex-col gap-1">
              <h1
                className="text-2xl sm:text-3xl font-extrabold text-[#222222] tracking-tight"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Gerenciamento da Galeria
              </h1>
              <p
                className="text-xs sm:text-sm text-[#756F67]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                Cadastre registros com foto de capa, descrição e link externo
                (ex.: Google Drive) para os álbuns da página pública.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                href="/admin/galeria/novo"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#f8ba01] text-[#121212] text-xs font-bold uppercase tracking-wider border-2 border-[#121212] shadow-[2.5px_2.5px_0px_#121212] hover:translate-x-0.5 hover:translate-y-0.5 transition-all"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <Plus className="w-4 h-4" />
                Novo Registro
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Cards de Métricas / Resumo ── */}
      <div className="px-4 sm:px-8 lg:px-12 pt-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-xl bg-white border border-[#E2DDD3] shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-[#756F67] uppercase tracking-wider">
                Total de Registros
              </span>
              <span className="text-2xl font-black text-[#222222]">
                {items.length}
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-[#f8ba01]/20 border border-[#f8ba01]/40 flex items-center justify-center text-[#121212]">
              <ImageIcon className="w-5 h-5" />
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white border border-[#E2DDD3] shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-[#756F67] uppercase tracking-wider">
                Com Link Externo (Drive/Álbum)
              </span>
              <span className="text-2xl font-black text-[#1a7d3c]">
                {items.filter((i) => Boolean(i.externalUrl)).length}
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-[#1a7d3c]/15 border border-[#1a7d3c]/30 flex items-center justify-center text-[#1a7d3c]">
              <ExternalLink className="w-5 h-5" />
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white border border-[#E2DDD3] shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-[#756F67] uppercase tracking-wider">
                Página Pública
              </span>
              <Link
                href="/galeria"
                target="_blank"
                className="text-sm font-bold text-[#1a7d3c] hover:underline flex items-center gap-1"
              >
                Abrir /galeria
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
            <button
              type="button"
              onClick={() => void refreshGallery()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#6b5e55] bg-[#FAF7F2] border border-[#E2DDD3] hover:bg-[#efe9de] transition-colors cursor-pointer"
              title="Recarregar registros da API"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Atualizar
            </button>
          </div>
        </div>
      </div>

      {/* ── Barra de Busca e Filtros ── */}
      <div className="px-4 sm:px-8 lg:px-12 pt-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#8C8077] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por título, data, local ou descrição..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-[#D4C9B6] text-sm text-[#222222] placeholder:text-[#9A8F86] focus:outline-none focus:border-[#f8ba01]"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {[
              { value: "all", label: "Todas as cores" },
              { value: "#dd341f", label: "Vermelho" },
              { value: "#f8ba01", label: "Amarelo" },
              { value: "#1a7d3c", label: "Verde" },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setAccentFilter(opt.value)}
                className={`px-3 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  accentFilter === opt.value
                    ? "bg-[#121212] text-white border-[#121212]"
                    : "bg-white text-[#5c5248] border-[#D4C9B6] hover:bg-[#FAF7F2]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Lista / Grid de Registros ── */}
      <div className="px-4 sm:px-8 lg:px-12 pt-6">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="p-12 text-center text-sm text-[#756F67] bg-white rounded-xl border border-[#E2DDD3]">
              Carregando registros da galeria...
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-xl border border-[#E2DDD3] flex flex-col items-center gap-3">
              <ImageIcon className="w-10 h-10 text-[#9A8F86]" />
              <p className="text-sm font-semibold text-[#5c5248]">
                Nenhum registro encontrado.
              </p>
              <Link
                href="/admin/galeria/novo"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#f8ba01] text-[#121212] text-xs font-bold border-2 border-[#121212]"
              >
                <Plus className="w-4 h-4" />
                Cadastrar primeiro registro
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-[#E2DDD3] shadow-[0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden flex flex-col"
                >
                  <div
                    className="h-1.5 w-full"
                    style={{ background: item.accentColor || "#f8ba01" }}
                  />

                  <div className="relative aspect-[16/10] bg-[#1D1B18] overflow-hidden border-b border-[#E2DDD3]">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-[#faf4e8] border border-[#121212] text-[10px] font-extrabold uppercase text-[#121212]">
                      {item.date}
                    </span>
                  </div>

                  <div className="p-4 flex flex-col gap-2 flex-1">
                    {item.location && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#756F67] flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    )}

                    <h3 className="text-base font-extrabold text-[#121212] uppercase leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#5c5248] line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>

                    {item.externalUrl ? (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-xs font-bold text-[#1a7d3c] hover:underline truncate"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{item.externalUrl}</span>
                      </a>
                    ) : (
                      <span className="mt-1 text-[11px] text-[#9A8F86] italic">
                        Sem link externo configurado
                      </span>
                    )}
                  </div>

                  <div className="px-4 py-3 bg-[#FAF7F2] border-t border-[#E2DDD3] flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/galeria/${item.id}/editar`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#D4C9B6] text-xs font-semibold text-[#222222] hover:bg-[#f8ba01]/20 transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Editar
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#D4C9B6] text-xs font-semibold text-[#dd341f] hover:bg-[#dd341f]/10 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Excluir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Modal de Confirmação de Exclusão ── */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-xl border-2 border-[#121212] shadow-[6px_6px_0px_#121212] p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-extrabold text-[#121212]">
              Excluir registro da galeria?
            </h2>
            <p className="text-sm text-[#5c5248]">
              Tem certeza que deseja remover{" "}
              <strong className="text-[#121212]">{deleteTarget.title}</strong>?
              Essa ação remove o card da página pública.
            </p>
            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-lg border border-[#D4C9B6] text-xs font-bold text-[#5c5248] hover:bg-[#FAF7F2] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                className="px-4 py-2 rounded-lg bg-[#dd341f] text-white text-xs font-bold border border-[#121212] cursor-pointer hover:opacity-90"
              >
                Excluir registro
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
