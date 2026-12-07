"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Droplets,
  Activity,
  Wind,
  ShieldCheck,
  Fan,
  Sparkles,
  BookOpen,
  Menu,
  X,
  Search,
  ChevronRight,
  ChevronLeft,
  ShoppingBag,
} from "lucide-react";
import SearchModal from "./SearchModal";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Mobile horizontal categories scroll state & ref
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const [canScrollMobileLeft, setCanScrollMobileLeft] = useState(false);
  const [canScrollMobileRight, setCanScrollMobileRight] = useState(true);

  const checkMobileScroll = () => {
    if (mobileNavRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = mobileNavRef.current;
      setCanScrollMobileLeft(scrollLeft > 8);
      setCanScrollMobileRight(scrollLeft < scrollWidth - clientWidth - 8);
    }
  };

  useEffect(() => {
    checkMobileScroll();
    const handleResize = () => checkMobileScroll();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollMobileNav = (direction: "left" | "right") => {
    if (mobileNavRef.current) {
      const scrollAmount = direction === "right" ? 180 : -180;
      mobileNavRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Global shortcut Cmd+K or Ctrl+K to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const rayons = [
    { slug: "deshumidificateurs-air", name: "Déshumidificateurs", shortName: "Déshumidificateurs", icon: Droplets },
    { slug: "diagnostic-humidite", name: "Mesure & Hygromètres", shortName: "Diagnostic & Mesure", icon: Activity },
    { slug: "sechage-linge-dressing", name: "Séchage Linge & Dressing", shortName: "Séchage Linge", icon: Wind },
    { slug: "anti-moisissures-traitement", name: "Anti-Moisissures & Murs", shortName: "Anti-Moisissures", icon: ShieldCheck },
    { slug: "purificateurs-air-spores", name: "Purificateurs & Spores HEPA", shortName: "Purificateurs HEPA", icon: Fan },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#f8fafc]/95 backdrop-blur-md border-b-2 border-[#e2e8f0] shadow-xs text-[#0f172a]">
      {/* Main Top Header Bar */}
      <div className="max-w-[1380px] mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 lg:gap-3">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-2.5 rounded-full bg-gradient-to-r from-[#0369a1] via-[#0284c7] to-[#0ea5e9] py-1.5 pl-2 pr-3.5 sm:pl-2.5 sm:pr-4 text-white no-underline shrink-0 transition-all hover:brightness-105 shadow-md border border-[#38bdf8]/40 group"
          aria-label="Le Coin de l'Air"
        >
          <div className="relative w-7 h-7 sm:w-8 sm:h-8 shrink-0 flex items-center justify-center transition-transform group-hover:scale-105 bg-white/20 rounded-full p-1 border border-white/30">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-white">
              <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
              <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
              <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
            </svg>
          </div>
          <span className="titre text-base sm:text-lg font-bold leading-none tracking-tight text-white whitespace-nowrap">
            Le Coin <span className="text-[#bae6fd]">de l&apos;Air</span>
          </span>
        </Link>

        {/* Desktop Main Navigation Bar */}
        <nav aria-label="Rayons assainissement et air sain" className="hidden lg:block shrink-0">
          <ul className="flex items-center gap-1 rounded-full bg-[#f1f5f9] p-1 border border-[#e2e8f0] shadow-inner">
            {rayons.map((rayon) => {
              const Icon = rayon.icon;
              const isActive = pathname === `/categorie/${rayon.slug}`;
              return (
                <li key={rayon.slug}>
                  <Link
                    href={`/categorie/${rayon.slug}`}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 xl:px-3 py-1 text-xs font-bold no-underline transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-[#0369a1] to-[#0284c7] text-white shadow-xs"
                        : "text-[#334155] hover:bg-white hover:text-[#0284c7]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{rayon.shortName}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Boutique Quick Jump on Mobile */}
          <Link
            href="/#rayons"
            className="hidden min-[360px]:inline-flex md:hidden items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#e0f2fe] border border-sky-300/80 text-[#0369a1] hover:bg-[#bae6fd] transition-all shadow-2xs text-xs font-extrabold shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#0284c7] shrink-0" />
            <span>Boutique</span>
          </Link>

          {/* Quick Search Trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex items-center justify-center gap-1.5 w-9 h-9 md:w-auto md:h-auto md:px-3 md:py-1.5 rounded-full bg-[#f1f5f9] border border-[#e2e8f0] text-[#334155] hover:bg-white hover:text-[#0284c7] hover:border-[#bae6fd] transition-all shadow-2xs text-xs font-semibold cursor-pointer shrink-0"
            aria-label="Rechercher un produit ou un guide"
          >
            <Search className="w-4 h-4 md:w-3.5 md:h-3.5 text-[#0284c7]" />
            <span className="hidden xl:inline">Rechercher...</span>
            <kbd className="hidden 2xl:inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-bold text-[#64748b] bg-white border border-[#e2e8f0] rounded shadow-2xs leading-none">
              ⌘K
            </kbd>
          </button>

          {/* Interactive Quiz CTA */}
          <Link
            href="/trouver-mon-appareil"
            className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs shrink-0 whitespace-nowrap ${
              pathname === "/trouver-mon-appareil"
                ? "bg-gradient-to-r from-[#0369a1] to-[#0284c7] text-white"
                : "bg-sky-50 text-[#0369a1] border border-sky-200 hover:bg-sky-100"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#0284c7] animate-pulse" />
            <span>Quiz Diagnostic</span>
          </Link>

          {/* Guides link */}
          <Link
            href="/guides"
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#e0f2fe] text-xs font-extrabold text-[#0369a1] hover:bg-[#bae6fd] transition-all shadow-sm border border-sky-300/40 shrink-0 whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#0369a1] shrink-0" />
            <span>Guides</span>
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full bg-white border border-[#e2e8f0] text-[#334155] hover:text-[#0f172a] shadow-2xs transition-colors cursor-pointer shrink-0"
            aria-label="Ouvrir le menu mobile"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Horizontal Category Bar (Sub-header) */}
      <div className="lg:hidden relative border-t border-[#e2e8f0] bg-[#f1f5f9]/90 backdrop-blur-xs">
        {/* Left Scroll Arrow */}
        {canScrollMobileLeft && (
          <div className="absolute left-0 top-0 bottom-0 z-20 flex items-center bg-gradient-to-r from-[#f1f5f9] via-[#f1f5f9]/90 to-transparent pr-4 pl-1">
            <button
              type="button"
              onClick={() => scrollMobileNav("left")}
              className="w-6 h-6 rounded-full bg-white border border-[#e2e8f0] shadow-sm flex items-center justify-center text-[#0284c7] hover:scale-105 active:scale-95 transition cursor-pointer"
              aria-label="Faire défiler vers la gauche"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Scrollable Container */}
        <div
          ref={mobileNavRef}
          onScroll={checkMobileScroll}
          className="flex items-center gap-2 overflow-x-auto py-2 px-3 no-scrollbar scroll-smooth"
        >
          <div className="flex items-center gap-1.5 shrink-0 pr-6">
            {rayons.map((rayon) => {
              const Icon = rayon.icon;
              const isActive = pathname === `/categorie/${rayon.slug}`;
              return (
                <Link
                  key={rayon.slug}
                  href={`/categorie/${rayon.slug}`}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-[#0284c7] text-white shadow-xs"
                      : "bg-white text-[#334155] border border-[#e2e8f0] hover:bg-[#f8fafc]"
                  }`}
                >
                  <Icon className={`w-3 h-3 shrink-0 ${isActive ? "text-white" : "text-[#0284c7]"}`} />
                  <span>{rayon.shortName}</span>
                </Link>
              );
            })}
            <span className="md:hidden w-px h-4 bg-[#cbd5e1] mx-0.5 shrink-0" aria-hidden="true" />
            <Link
              href="/trouver-mon-appareil"
              className={`md:hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-colors shadow-2xs ${
                pathname === "/trouver-mon-appareil"
                  ? "bg-gradient-to-r from-[#0369a1] to-[#0284c7] text-white shadow-xs"
                  : "bg-sky-50 text-[#0369a1] border border-sky-200"
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#0284c7] animate-pulse" />
              <span>Quiz Diagnostic</span>
            </Link>
            <Link
              href="/guides"
              className={`md:hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-colors shadow-2xs ${
                pathname === "/guides"
                  ? "bg-[#0284c7] text-white shadow-xs"
                  : "bg-[#0284c7] text-white hover:bg-[#0369a1]"
              }`}
            >
              <BookOpen className="w-3 h-3 text-white" />
              <span>Guides d&apos;Air</span>
            </Link>
          </div>
        </div>

        {/* Right Scroll Arrow */}
        {canScrollMobileRight && (
          <div className="absolute right-0 top-0 bottom-0 z-20 flex items-center bg-gradient-to-l from-[#f1f5f9] via-[#f1f5f9]/90 to-transparent pl-4 pr-1">
            <button
              type="button"
              onClick={() => scrollMobileNav("right")}
              className="w-6 h-6 rounded-full bg-white border border-[#e2e8f0] shadow-sm flex items-center justify-center text-[#0284c7] hover:scale-105 active:scale-95 transition cursor-pointer"
              aria-label="Voir les autres catégories"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b-2 border-[#e2e8f0] px-4 py-4 space-y-3 shadow-xl">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284c7] flex items-center gap-1.5">
            <ShoppingBag className="w-3.5 h-3.5 text-[#0284c7]" />
            <span>Boutique &amp; Rayons Air Sain</span>
          </p>
          <div className="grid grid-cols-2 gap-2">
            {rayons.map((rayon) => {
              const Icon = rayon.icon;
              return (
                <Link
                  key={rayon.slug}
                  href={`/categorie/${rayon.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#f8fafc] text-xs font-bold text-[#0f172a] hover:bg-[#f0f9ff] transition-colors border border-[#e2e8f0]"
                >
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#0369a1] to-[#0284c7] flex items-center justify-center text-white shrink-0 shadow-xs">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span>{rayon.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#e2e8f0] space-y-2">
            <Link
              href="/trouver-mon-appareil"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-gradient-to-r from-[#0369a1] to-[#0284c7] text-white text-xs font-bold shadow-xs hover:brightness-105 transition-all"
            >
              <Sparkles className="w-4 h-4 text-[#bae6fd]" />
              <span>Quiz Diagnostic : Trouver mon Déshumidificateur</span>
            </Link>

            <Link
              href="/guides"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-[#f0f9ff] text-xs font-extrabold text-[#0284c7] border border-[#bae6fd] shadow-sm hover:bg-[#e0f2fe]"
            >
              <BookOpen className="w-4 h-4 text-[#0284c7]" />
              <span>Consulter tous les Guides Climat &amp; Humidité</span>
            </Link>

            <Link
              href="/a-propos"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2 rounded-full bg-[#f8fafc] text-xs font-semibold text-[#64748b] hover:text-[#0f172a] border border-[#e2e8f0] transition-colors"
            >
              <span>À propos &amp; Méthodologie Le Coin de l&apos;Air</span>
            </Link>
          </div>
        </div>
      )}

      {/* Global Instant Live Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}
