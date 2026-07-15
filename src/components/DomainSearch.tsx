"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";

interface DomainSearchProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export function DomainSearch({ onSearch, isLoading }: DomainSearchProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query.trim());
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative flex items-center w-full group">
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
          {isLoading ? (
            <span className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
          ) : (
            <Search className="w-5 h-5" />
          )}
        </div>
        
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find your perfect domain..."
          className="w-full py-3.5 pl-12 pr-4 text-base rounded-xl border border-border bg-card shadow-sm hover:border-primary/40 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground/70"
          autoComplete="off"
          spellCheck="false"
        />
      </div>
    </div>
  );
}
