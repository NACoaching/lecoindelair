"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, Sparkles, ArrowRight, Tag } from "lucide-react";
import { products, categories } from "@/lib/data";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Filter products by search query
  const filteredProducts = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return products
      .filter((p) => {
        return (
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.categorySlug.toLowerCase().includes(q) ||
          (p.subCategoryLabel && p.subCategoryLabel.toLowerCase().includes(q))
        );
      })
      .slice(0, 8);
  }, [query]);

  // Filter matching categories
  const matchingCategories = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.tagline?.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [query]);

  const quickPills = [
    "Déshumidificateur",
    "Cave froide",
    "Hygromètre",
    "HEPA",
    "Anti-moisissure",
    "Séchoir linge",
    "Meaco",
    "Trotec",
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 px-4 bg-black/45 backdrop-blur-xs animate-in fade-in duration-200">
      {/* Backdrop click to close */}
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border-2 border-[#e2e8f0] shadow-2xl overflow-hidden z-10 flex flex-col max-h-[80vh]">
        {/* Search Header Input */}
        <div className="p-4 sm:p-5 border-b border-[#e2e8f0] flex items-center gap-3 bg-[#f8fafc]">
          <Search className="w-5 h-5 text-[#0284c7] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un appareil, un problème, une marque (ex: Meaco, cave, HEPA...)"
            className="w-full bg-transparent text-sm sm:text-base font-semibold text-[#0f172a] placeholder-[#64748b] outline-hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-1 rounded-full hover:bg-white text-[#64748b] hover:text-[#0f172a]"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold text-[#64748b] bg-white border border-[#e2e8f0] rounded-md shadow-2xs">
              ESC
            </kbd>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-sky-100 text-[#334155] hover:text-[#0284c7] transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body / Results */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* Default Suggestions when input is empty */}
          {!query && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#64748b] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#0284c7]" />
                <span>Recherches populaires :</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {quickPills.map((pill) => (
                  <button
                    key={pill}
                    type="button"
                    onClick={() => setQuery(pill)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#f8fafc] border border-[#e2e8f0] text-[#0f172a] hover:bg-[#0284c7] hover:text-white hover:border-[#0284c7] transition-all cursor-pointer"
                  >
                    {pill}
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-[#e2e8f0]">
                <p className="text-xs text-[#64748b]">
                  {products.length} références analysées et {categories.length} rayons climat disponibles.
                </p>
              </div>
            </div>
          )}

          {/* Results List */}
          {query && (
            <div className="space-y-4">
              {/* Matching Categories */}
              {matchingCategories.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                    Rayon correspondant :
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {matchingCategories.map((c) => (
                      <Link
                        key={c.id}
                        href={`/categorie/${c.slug}`}
                        onClick={onClose}
                        className="p-3 rounded-2xl bg-sky-50/70 border border-sky-200/80 flex items-center justify-between text-xs font-bold text-[#0f172a] hover:bg-sky-100 transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <Tag className="w-3.5 h-3.5 text-[#0284c7]" />
                          <span>{c.name}</span>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#0284c7]" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Matching Products */}
              {filteredProducts.length > 0 ? (
                <div className="space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
                    Produits ({filteredProducts.length}) :
                  </span>
                  <div className="space-y-2">
                    {filteredProducts.map((p) => (
                      <Link
                        key={p.id}
                        href={`/${p.slug}`}
                        onClick={onClose}
                        className="flex items-center justify-between gap-3 p-2.5 sm:p-3 rounded-2xl hover:bg-[#f8fafc] border border-transparent hover:border-[#e2e8f0] transition-all group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white border border-[#e2e8f0] shrink-0">
                            <Image
                              src={p.imageUrl}
                              alt={p.title}
                              fill
                              sizes="48px"
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-black uppercase text-[#0284c7] tracking-wider">
                                {p.brand}
                              </span>
                              {p.subCategoryLabel && (
                                <span className="text-[10px] px-2 py-0.2 rounded-full bg-[#f1f5f9] text-[#334155] hidden sm:inline">
                                  {p.subCategoryLabel}
                                </span>
                              )}
                            </div>
                            <p className="titre font-bold text-xs sm:text-sm text-[#0f172a] truncate group-hover:text-[#0284c7] transition-colors">
                              {p.title}
                            </p>
                            <p className="text-[11px] text-[#64748b] line-clamp-1">
                              {p.tagline}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-xs font-bold text-[#0f172a] block">
                            {p.priceIndication}
                          </span>
                          <span className="text-[10px] font-semibold text-[#0284c7] group-hover:underline flex items-center justify-end gap-0.5">
                            <span>Voir le test</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                matchingCategories.length === 0 && (
                  <div className="py-8 text-center text-[#334155] space-y-2">
                    <p className="text-sm font-semibold">
                      Aucun article trouvé pour &quot;{query}&quot;.
                    </p>
                    <p className="text-xs text-[#64748b]">
                      Essayez un terme plus général comme &quot;déshumidificateur&quot;, &quot;hygromètre&quot;, &quot;HEPA&quot; ou &quot;moisissure&quot;.
                    </p>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
