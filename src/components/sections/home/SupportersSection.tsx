import { ResponsiblesCarousel } from "@/components/sections/home/ResponsiblesCarousel";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import { responsibles } from "@/data/members";
import { categoryCards, institutionalPartners } from "@/data/supporters";
import svgPaths from "@/imports/Group36/svg-hkzbekptio";

/** Card de categoria de apoiadores com foto e label na base */
function CategoryCard({
  photo,
  label,
  accentColor,
}: {
  photo: string;
  label: string;
  accentColor: string;
}) {
  return (
    <div
      className="relative overflow-hidden flex-1 min-w-0"
      style={{
        border: "2.5px solid #121212",
        boxShadow: "4px 4px 0px #121212",
        borderRadius: 3,
        minWidth: 0,
      }}
    >
      {/* Photo */}
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: "3/4" }}
      >
        <ImageWithFallback
          src={photo}
          alt={label}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: "55%",
            background:
              "linear-gradient(to top, rgba(18,18,18,0.92) 0%, transparent 100%)",
          }}
        />
        {/* Accent top strip */}
        <div
          className="absolute top-0 left-0 right-0 h-[5px]"
          style={{ background: accentColor }}
        />
        {/* Label */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <span
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(12px, 1.4vw, 15px)",
              lineHeight: 1.2,
              color: "#f1e5d1",
              letterSpacing: "0.5px",
              display: "block",
            }}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Logo para parceiros institucionais */
function PartnerLogo({ name, sub }: { name: string; sub?: string }) {
  return (
    <div className="flex flex-col items-center justify-center text-center w-full">
      <span
        style={{
          fontFamily: "'Anton', sans-serif",
          fontSize: "clamp(13px, 1.15vw, 15px)",
          lineHeight: 1.2,
          color: "#f1e5d1",
          letterSpacing: "0.4px",
          whiteSpace: "pre-line",
        }}
      >
        {name}
      </span>
      {sub && (
        <span
          className="mt-1"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            fontSize: "10.5px",
            lineHeight: 1.35,
            color: "#9a8f86",
            whiteSpace: "pre-line",
          }}
        >
          {sub}
        </span>
      )}
    </div>
  );
}

export function SupportersSection() {
  return (
    <section className="w-full">
      {/* ── Top block: Responsáveis pela Zambô ── */}
      <div className="max-w-[1370px] mx-auto px-6 lg:px-[80px] pt-20 pb-12">
        <div className="flex flex-col items-center gap-10">
          <h2
            className="uppercase text-center"
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: "clamp(38px, 5.2vw, 68px)",
              lineHeight: 1,
              color: "#121212",
              letterSpacing: "1px",
            }}
          >
            RESPONSÁVEIS PELA{" "}
            <span style={{ color: "#dd341f" }}>ZAMBÔ</span>
          </h2>

          <ResponsiblesCarousel members={responsibles} />
        </div>
      </div>

      {/* ── Category cards ── */}
      <div className="w-full px-6 lg:px-[80px] py-14">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 800,
              fontSize: 11,
              letterSpacing: "2px",
              color: "#6b5e55",
            }}
          >
            APOIADORES, ARTISTAS E AMIGOS DA ZAMBÔ
          </span>
          <div className="grid gap-4 items-stretch grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {categoryCards.map((card) => (
              <CategoryCard
                key={card.label}
                photo={card.photo}
                label={card.label}
                accentColor={card.accentColor}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Institutional partners band ── */}
      <div
        className="bg-[#1d1b18] w-full py-6 px-6 lg:px-[80px]"
        style={{
          borderTop: "2px solid #121212",
        }}
      >
        <div className="max-w-[1200px] mx-auto">
          <span
            className="block mb-4 text-center lg:text-left"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 800,
              fontSize: 11,
              letterSpacing: "2px",
              color: "#9a8f86",
            }}
          >
            PARCEIROS INSTITUCIONAIS E PATROCINADORES
          </span>

          {/* Linha 1: Instituições e Poder Público (6 itens) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-4 lg:gap-y-0 lg:divide-x lg:divide-[#2e2a25]">
            {institutionalPartners.slice(0, 6).map((p) => (
              <div
                key={p.name}
                className="px-3 py-1.5 flex items-center justify-center"
              >
                <PartnerLogo name={p.name} sub={p.sub} />
              </div>
            ))}
          </div>

          {/* Linha 2: Pontos de Cultura, Coletivos e Territórios (3 itens) */}
          {institutionalPartners.length > 6 && (
            <div className="mt-4 pt-4 border-t border-[#2e2a25] grid grid-cols-1 sm:grid-cols-3 gap-y-4 sm:gap-y-0 sm:divide-x sm:divide-[#2e2a25]">
              {institutionalPartners.slice(6).map((p) => (
                <div
                  key={p.name}
                  className="px-4 py-1.5 flex items-center justify-center"
                >
                  <PartnerLogo name={p.name} sub={p.sub} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Footer CTA strip ── */}
      <div
        className="w-full px-6 lg:px-[80px] py-6"
        style={{ background: "#f8ba01", borderTop: "3px solid #121212" }}
      >
        <div className="w-full max-w-[1200px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-baseline gap-3 flex-1">
            <span
              style={{
                fontFamily: "'Anton', sans-serif",
                fontSize: "clamp(18px, 2.2vw, 26px)",
                lineHeight: 1,
                color: "#121212",
                letterSpacing: "0.5px",
                whiteSpace: "nowrap",
              }}
            >
              NOSSA FORÇA É COLETIVA.
            </span>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                fontSize: 14,
                lineHeight: "20px",
                color: "#3a342f",
              }}
            >
              Seja um parceiro da Zambô e ajude a transformar realidades.
            </span>
          </div>
          <a
            href="https://www.instagram.com/zambomnc/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 shrink-0 bg-[#121212] uppercase rounded-[4px] px-6 py-3"
            style={{
              fontFamily: "'Anton', sans-serif",
              fontSize: 16,
              lineHeight: "24px",
              color: "#f8ba01",
              boxShadow: "4px 4px 0px rgba(0,0,0,0.25)",
              whiteSpace: "nowrap",
            }}
          >
            FALE CONOSCO
            <svg
              width="22"
              height="22"
              viewBox="0 0 28 28"
              fill="none"
              role="img"
              aria-label="Seta"
            >
              <path d={svgPaths.p3e0d45f0} fill="#f8ba01" stroke="#f8ba01" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
