"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MagnifyingGlass, Clock, TrendUp, X } from "@phosphor-icons/react/dist/ssr";

export interface SearchSuggestion {
  id: string;
  title: string;
  subtitle?: string;
  price?: string;
  photoSrc?: string;
  href: string;
}

interface GlassSearchBarProps {
  /** `floating` = large bar over the banner photo. `compact` = sticky under the header. */
  variant?: "floating" | "compact";
  placeholder?: string;
  recentSearches?: string[];
  popularSearches?: string[];
  suggestions?: SearchSuggestion[];
  onQuery?: (query: string) => void;
  className?: string;
}

export function GlassSearchBar({
  variant = "floating",
  placeholder = "Search by model, brand or part number",
  recentSearches = [],
  popularSearches = [],
  suggestions = [],
  onQuery,
  className = "",
}: GlassSearchBarProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const submit = (q: string) => {
    setOpen(false);
    router.push(`/browse?q=${encodeURIComponent(q)}`);
  };

  const showPanel = open;
  const isFloating = variant === "floating";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(query);
        }}
        className={[
          "glass-bar flex items-center transition-[height,padding] duration-300",
          isFloating ? "h-14 lg:h-16 px-5 lg:px-6 rounded-full overflow-hidden" : "h-11 px-3",
        ].join(" ")}
      >
        <MagnifyingGlass size={isFloating ? 22 : 18} className="text-ink/70 shrink-0" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onQuery?.(e.target.value);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          className={[
            "flex-1 min-w-0 bg-transparent outline-none px-3 text-ink placeholder:text-ink/60",
            isFloating ? "text-base lg:text-lg" : "text-[15px]",
          ].join(" ")}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              onQuery?.("");
            }}
            aria-label="Clear search"
            className="p-1 text-ink/60"
          >
            <X size={16} />
          </button>
        )}
        <button
          type="submit"
          className={[
            "h-full px-4 lg:px-5 ml-2 bg-ink text-white font-bold shrink-0",
            isFloating ? "-mr-5 lg:-mr-6" : "-mr-4 lg:-mr-5",
          ].join(" ")}
        >
          Search
        </button>
      </form>

      {showPanel && (
        <div
          className={[
            "glass-panel absolute left-0 right-0 top-[calc(100%+8px)] z-40 p-4 max-h-[70vh] overflow-y-auto",
            isFloating ? "rounded-3xl" : "",
          ].join(" ")}
        >
          {query.length === 0 ? (
            <>
              {recentSearches.length > 0 && (
                <Section icon={<Clock size={16} className="text-muted" />} title="Recent searches">
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((r) => (
                      <button
                        key={r}
                        onClick={() => submit(r)}
                        className="h-9 px-3 border border-field text-[14px] font-bold hover:border-ink"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </Section>
              )}
              {popularSearches.length > 0 && (
                <Section icon={<TrendUp size={16} className="text-muted" />} title="Popular models">
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((r) => (
                      <button
                        key={r}
                        onClick={() => submit(r)}
                        className="h-9 px-3 border border-field text-[14px] font-bold hover:border-ink"
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </Section>
              )}
            </>
          ) : (
            <div className="divide-y divide-line">
              {suggestions.length === 0 && (
                <p className="text-muted py-6 text-center text-[14px]">No matches yet — press Search.</p>
              )}
              {suggestions.map((s) => (
                <Link
                  key={s.id}
                  href={s.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  {s.photoSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={s.photoSrc} alt="" className="w-12 h-12 object-cover bg-page shrink-0" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-ink truncate">{s.title}</p>
                    {s.subtitle && <p className="text-[13px] text-muted truncate">{s.subtitle}</p>}
                  </div>
                  {s.price && <p className="font-bold text-ink shrink-0">{s.price}</p>}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex items-center gap-2 mb-2 text-[13px] font-bold text-muted">
        {icon}
        {title}
      </div>
      {children}
    </div>
  );
}
