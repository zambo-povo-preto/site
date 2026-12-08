"use client";

import { PresidentCard } from "@/components/ui/PresidentCard";
import type { President } from "@/types/member";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export function ResponsiblesCarousel({ members }: { members: President[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hasOverflow, setHasOverflow] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const overflow = el.scrollWidth > el.clientWidth + 4;
    setHasOverflow(overflow);
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;

    const observer = new ResizeObserver(checkScroll);
    observer.observe(el);
    window.addEventListener("resize", checkScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll, members.length]);

  const scrollByCard = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = Math.max(340, el.clientWidth * 0.75);
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full">
      {/* Seta Esquerda (só aparece quando há mais cards que cabem na tela) */}
      {hasOverflow && canScrollLeft && (
        <button
          type="button"
          onClick={() => scrollByCard("left")}
          aria-label="Ver responsáveis anteriores"
          className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-11 h-11 rounded-[4px] bg-[#f8ba01] text-[#121212] border-2 border-[#121212] shadow-[3px_3px_0px_#121212] items-center justify-center hover:scale-105 transition-transform cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
        </button>
      )}

      {/* Lista horizontal de cards */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className={`flex gap-6 overflow-x-auto pb-3 scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          !hasOverflow ? "justify-center" : "justify-start"
        }`}
      >
        {members.map((member) => (
          <div
            key={member.name}
            className={`shrink-0 snap-start ${
              members.length === 1
                ? "w-full max-w-[360px]"
                : "w-[85vw] sm:w-[320px] lg:w-[340px]"
            }`}
          >
            <PresidentCard member={member} />
          </div>
        ))}
      </div>

      {/* Seta Direita (só aparece quando há mais cards que cabem na tela) */}
      {hasOverflow && canScrollRight && (
        <button
          type="button"
          onClick={() => scrollByCard("right")}
          aria-label="Ver próximos responsáveis"
          className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-11 h-11 rounded-[4px] bg-[#f8ba01] text-[#121212] border-2 border-[#121212] shadow-[3px_3px_0px_#121212] items-center justify-center hover:scale-105 transition-transform cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" strokeWidth={2.5} />
        </button>
      )}

      {/* Botões de navegação no mobile quando há overflow */}
      {hasOverflow && (
        <div className="flex sm:hidden items-center justify-center gap-3 mt-4">
          <button
            type="button"
            onClick={() => scrollByCard("left")}
            disabled={!canScrollLeft}
            aria-label="Anterior"
            className="w-10 h-10 rounded-[4px] bg-[#f8ba01] text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] flex items-center justify-center disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard("right")}
            disabled={!canScrollRight}
            aria-label="Próximo"
            className="w-10 h-10 rounded-[4px] bg-[#f8ba01] text-[#121212] border-2 border-[#121212] shadow-[2px_2px_0px_#121212] flex items-center justify-center disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>
      )}
    </div>
  );
}
