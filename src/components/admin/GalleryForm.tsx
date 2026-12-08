"use client";

import { Breadcrumbs } from "@/components/admin/Breadcrumbs";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { useGallery } from "@/contexts/GalleryContext";
import type { GalleryItem } from "@/types/gallery";
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  UploadCloud,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useRef, useState } from "react";

const ACCENT_COLORS = [
  { value: "#dd341f", label: "Vermelho Pan-Africano", color: "#dd341f" },
  { value: "#f8ba01", label: "Amarelo Ouro (Padrão)", color: "#f8ba01" },
  { value: "#1a7d3c", label: "Verde Pan-Africano", color: "#1a7d3c" },
];

interface GalleryFormProps {
  initialItem?: GalleryItem;
}

export function GalleryForm({ initialItem }: GalleryFormProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addGalleryItem, updateGalleryItem } = useGallery();
  const isEditing = Boolean(initialItem);

  const [title, setTitle] = useState(initialItem?.title || "");
  const [date, setDate] = useState(initialItem?.date || "");
  const [location, setLocation] = useState(initialItem?.location || "");
  const [photographer, setPhotographer] = useState(
    initialItem?.photographer || "",
  );
  const [description, setDescription] = useState(
    initialItem?.description || "",
  );
  const [image, setImage] = useState(initialItem?.image || "");
  const [imageFileName, setImageFileName] = useState("");
  const [externalUrl, setExternalUrl] = useState(
    initialItem?.externalUrl || "",
  );
  const [accentColor, setAccentColor] = useState(
    initialItem?.accentColor || "#dd341f",
  );
  const [isDragging, setIsDragging] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleProcessFile = (selectedFile: File) => {
    if (!selectedFile.type.startsWith("image/")) {
      setErrorMsg("O arquivo selecionado deve ser uma imagem (JPG, PNG, WebP).");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setErrorMsg("A imagem de capa deve ter no máximo 5MB.");
      return;
    }

    setErrorMsg("");
    setImageFileName(selectedFile.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      setImage((e.target?.result as string) || "");
    };
    reader.onerror = () => {
      setErrorMsg("Erro ao carregar imagem do dispositivo.");
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!title.trim()) {
      setErrorMsg("Informe o título do registro.");
      return;
    }
    if (!date.trim()) {
      setErrorMsg("Informe a data ou período (ex.: Novembro 2024).");
      return;
    }
    if (!image.trim()) {
      setErrorMsg("Envie uma foto de capa ou informe a URL da imagem.");
      return;
    }
    if (!description.trim()) {
      setErrorMsg("Informe uma descrição para o registro.");
      return;
    }

    setLoading(true);

    const payload: Omit<GalleryItem, "id"> = {
      title: title.trim().toUpperCase(),
      date: date.trim(),
      location: location.trim() || undefined,
      photographer: photographer.trim() || undefined,
      description: description.trim(),
      image: image.trim(),
      externalUrl: externalUrl.trim() || undefined,
      accentColor,
    };

    try {
      if (isEditing && initialItem) {
        await updateGalleryItem(initialItem.id, payload);
        setSuccessMsg("Registro atualizado com sucesso!");
      } else {
        await addGalleryItem(payload);
        setSuccessMsg("Registro adicionado à galeria com sucesso!");
      }

      setTimeout(() => {
        router.push("/admin/galeria");
      }, 600);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Erro ao salvar registro na API.",
      );
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#222222] pb-16">
      <div className="px-4 sm:px-8 lg:px-12 pt-7">
        <div className="max-w-5xl mx-auto flex flex-col gap-3">
          <Breadcrumbs
            items={[
              { label: "Painel", href: "/admin" },
              { label: "Galeria", href: "/admin/galeria" },
              { label: isEditing ? "Editar Registro" : "Novo Registro" },
            ]}
          />

          <div className="flex items-center justify-between gap-4 pt-1">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#222222] tracking-tight">
                {isEditing
                  ? "Editar Registro da Galeria"
                  : "Novo Registro na Galeria"}
              </h1>
              <p className="text-xs sm:text-sm text-[#756F67] mt-1">
                Defina uma foto de capa, os detalhes do evento e o link externo
                (Google Drive, álbum, etc.) para onde o card vai levar.
              </p>
            </div>

            <Link
              href="/admin/galeria"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#D4C9B6] text-xs font-bold text-[#5c5248] hover:bg-[#FAF7F2]"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Link>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-8 lg:px-12 pt-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Formulário */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white rounded-xl border border-[#E2DDD3] shadow-sm p-6 flex flex-col gap-5"
          >
            {errorMsg && (
              <div className="p-3 rounded-lg bg-[#dd341f]/10 border border-[#dd341f]/30 text-xs font-semibold text-[#dd341f]">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="p-3 rounded-lg bg-[#1a7d3c]/10 border border-[#1a7d3c]/30 text-xs font-semibold text-[#1a7d3c] flex items-center gap-2">
                <Check className="w-4 h-4" />
                {successMsg}
              </div>
            )}

            {/* Título */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="gallery-title"
                className="text-xs font-bold uppercase tracking-wider text-[#3a342f]"
              >
                Título do Registro *
              </label>
              <input
                id="gallery-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex.: KIZOMBA DA CONSCIÊNCIA NEGRA"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4C9B6] bg-[#FAF7F2]/60 text-sm focus:outline-none focus:border-[#f8ba01] focus:bg-white"
              />
            </div>

            {/* Data & Localização */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="gallery-date"
                  className="text-xs font-bold uppercase tracking-wider text-[#3a342f]"
                >
                  Data / Período *
                </label>
                <input
                  id="gallery-date"
                  type="text"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="Ex.: Novembro 2024"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4C9B6] bg-[#FAF7F2]/60 text-sm focus:outline-none focus:border-[#f8ba01] focus:bg-white"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="gallery-location"
                  className="text-xs font-bold uppercase tracking-wider text-[#3a342f]"
                >
                  Localização
                </label>
                <input
                  id="gallery-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Ex.: Caraguatatuba — SP"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4C9B6] bg-[#FAF7F2]/60 text-sm focus:outline-none focus:border-[#f8ba01] focus:bg-white"
                />
              </div>
            </div>

            {/* Link Externo (Drive / Álbum) */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="gallery-external-url"
                className="text-xs font-bold uppercase tracking-wider text-[#3a342f]"
              >
                Link Externo do Álbum (Google Drive, etc.)
              </label>
              <div className="relative flex items-center">
                <ExternalLink className="w-4 h-4 text-[#8C8077] absolute left-3.5 pointer-events-none" />
                <input
                  id="gallery-external-url"
                  type="url"
                  value={externalUrl}
                  onChange={(e) => setExternalUrl(e.target.value)}
                  placeholder="https://drive.google.com/drive/folders/..."
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-[#D4C9B6] bg-[#FAF7F2]/60 text-sm focus:outline-none focus:border-[#f8ba01] focus:bg-white"
                />
              </div>
              <p className="text-[11px] text-[#756F67]">
                Ao preencher, o botão do card na galeria levará diretamente para
                esse link externo (sem armazenar todas as fotos no site).
              </p>
            </div>

            {/* Foto de Capa */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#3a342f]">
                Foto de Capa *
              </label>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleProcessFile(file);
                }}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-colors ${
                  isDragging
                    ? "border-[#f8ba01] bg-[#f8ba01]/10"
                    : "border-[#D4C9B6] bg-[#FAF7F2]/70 hover:border-[#121212]"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleProcessFile(file);
                  }}
                />
                <UploadCloud className="w-7 h-7 mx-auto text-[#756F67] mb-1.5" />
                <p className="text-xs font-semibold text-[#222222]">
                  {imageFileName
                    ? `Imagem selecionada: ${imageFileName}`
                    : "Clique ou arraste uma foto de capa aqui (máx. 5MB)"}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#8C8077] shrink-0" />
                <input
                  type="text"
                  value={image.startsWith("data:") ? "" : image}
                  onChange={(e) => {
                    setImageFileName("");
                    setImage(e.target.value);
                  }}
                  placeholder="Ou cole a URL da imagem de capa (ex.: /img/teste17.jpg)"
                  className="w-full px-3 py-2 rounded-lg border border-[#D4C9B6] bg-[#FAF7F2]/60 text-xs focus:outline-none focus:border-[#f8ba01] focus:bg-white"
                />
                {image && (
                  <button
                    type="button"
                    onClick={() => {
                      setImage("");
                      setImageFileName("");
                    }}
                    className="p-2 rounded-lg border border-[#D4C9B6] text-[#756F67] hover:text-[#dd341f] cursor-pointer"
                    title="Remover imagem"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Descrição */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="gallery-description"
                className="text-xs font-bold uppercase tracking-wider text-[#3a342f]"
              >
                Descrição *
              </label>
              <textarea
                id="gallery-description"
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descreva o evento, oficina ou ação cultural..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4C9B6] bg-[#FAF7F2]/60 text-sm focus:outline-none focus:border-[#f8ba01] focus:bg-white resize-y"
              />
            </div>

            {/* Fotógrafo / Crédito & Cor de Destaque */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="gallery-photographer"
                  className="text-xs font-bold uppercase tracking-wider text-[#3a342f]"
                >
                  Crédito / Acervo
                </label>
                <input
                  id="gallery-photographer"
                  type="text"
                  value={photographer}
                  onChange={(e) => setPhotographer(e.target.value)}
                  placeholder="Ex.: Acervo Zambô"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#D4C9B6] bg-[#FAF7F2]/60 text-sm focus:outline-none focus:border-[#f8ba01] focus:bg-white"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#3a342f]">
                  Cor da Faixa
                </span>
                <div className="flex items-center gap-2 pt-1">
                  {ACCENT_COLORS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setAccentColor(c.value)}
                      title={c.label}
                      className={`w-8 h-8 rounded-lg border-2 cursor-pointer transition-transform ${
                        accentColor === c.value
                          ? "border-[#121212] scale-110 shadow-[2px_2px_0px_#121212]"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                      style={{ background: c.color }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <Link
                href="/admin/galeria"
                className="px-4 py-2.5 rounded-lg border border-[#D4C9B6] text-xs font-bold text-[#5c5248] hover:bg-[#FAF7F2]"
              >
                Cancelar
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2.5 rounded-lg bg-[#f8ba01] text-[#121212] text-xs font-bold uppercase tracking-wider border-2 border-[#121212] shadow-[2.5px_2.5px_0px_#121212] hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer disabled:opacity-60"
              >
                {loading
                  ? "Salvando..."
                  : isEditing
                    ? "Salvar Alterações"
                    : "Publicar na Galeria"}
              </button>
            </div>
          </form>

          {/* Pré-visualização ao vivo do Card */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#756F67]">
              Pré-visualização do Card
            </span>
            <article
              className="flex flex-col justify-between overflow-hidden rounded-[4px]"
              style={{
                background: "#faf4e8",
                border: "2.5px solid #121212",
                boxShadow: "4px 4px 0px #121212",
              }}
            >
              <div
                className="w-full h-[6px]"
                style={{ background: accentColor }}
              />
              <div className="relative w-full aspect-[4/3] bg-[#1D1B18] border-b-[2.5px] border-[#121212] overflow-hidden">
                {image ? (
                  <ImageWithFallback
                    src={image}
                    alt={title || "Pré-visualização"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#9A8F86] gap-2 p-6 text-center">
                    <ImageIcon className="w-8 h-8" />
                    <span className="text-xs font-medium">
                      A foto de capa aparecerá aqui
                    </span>
                  </div>
                )}
                <div
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-[3px] text-[10.5px] font-extrabold uppercase tracking-wider"
                  style={{
                    background: "#faf4e8",
                    color: "#121212",
                    border: "2px solid #121212",
                    boxShadow: "2px 2px 0px #121212",
                  }}
                >
                  {date || "DATA DO EVENTO"}
                </div>
              </div>

              <div className="p-5 flex flex-col gap-1.5">
                {(location || !isEditing) && (
                  <span
                    className="font-extrabold uppercase tracking-wider text-[11px] flex items-center gap-1.5"
                    style={{
                      color:
                        accentColor === "#f8ba01" ? "#b27700" : accentColor,
                    }}
                  >
                    <MapPin className="w-3 h-3" />
                    {location || "CARAGUATATUBA — SP"}
                  </span>
                )}
                <h3
                  className="uppercase tracking-tight text-[#121212]"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "22px",
                    lineHeight: 1.15,
                  }}
                >
                  {title || "TÍTULO DO REGISTRO"}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#5c5248] line-clamp-3">
                  {description ||
                    "A descrição do registro aparecerá aqui para os visitantes."}
                </p>
              </div>

              <div className="p-5 pt-0">
                <div
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-[4px] uppercase"
                  style={{
                    fontFamily: "'Anton', sans-serif",
                    fontSize: "14px",
                    letterSpacing: "0.5px",
                    background: "#f8ba01",
                    color: "#121212",
                    border: "2px solid #121212",
                    boxShadow: "2.5px 2.5px 0px #121212",
                  }}
                >
                  <span>
                    {externalUrl ? "ABRIR ÁLBUM" : "AMPLIAR REGISTRO"}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
