"use client";

import { useEffect, useState, useMemo } from "react";
import { DomainCard, DomainResult } from "./DomainCard";
import { CustomSelect } from "./CustomSelect";
import { SlidersHorizontal } from "lucide-react";

interface DomainListProps {
  query: string;
}

export function DomainList({ query }: DomainListProps) {
  const [results, setResults] = useState<DomainResult[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  
  // Filter States
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc" | "name-asc">("default");
  const [displayLimit, setDisplayLimit] = useState<number>(5);

  useEffect(() => {
    if (!query) {
      setResults([]);
      setErrorMessage(null);
      return;
    }

    let isMounted = true;
    setIsSearching(true);
    setResults([]); // clear previous results
    setErrorMessage(null);

    const fetchDomains = async () => {
      try {
        const response = await fetch(`/api/domains?query=${encodeURIComponent(query)}`);
        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch domain data");
        }
        
        if (isMounted && data.results) {
          setResults(data.results);
          setIsSearching(false);
        }
      } catch (error: any) {
        console.error("Error fetching domains:", error);
        if (isMounted) {
          setErrorMessage(error.message);
          setIsSearching(false);
        }
      }
    };

    fetchDomains();

    return () => {
      isMounted = false;
    };
  }, [query]);

  // Derived state for filtering and sorting
  const displayedResults = useMemo(() => {
    let filtered = [...results];

    // Filter
    if (showAvailableOnly) {
      filtered = filtered.filter(item => item.available);
    }

    // Sort
    if (sortBy === "price-asc" || sortBy === "price-desc") {
      filtered.sort((a, b) => {
        const priceA = a.available && a.price !== null ? a.price : Infinity;
        const priceB = b.available && b.price !== null ? b.price : Infinity;
        
        if (sortBy === "price-asc") return priceA - priceB;
        return priceB - priceA;
      });
    } else if (sortBy === "name-asc") {
      filtered.sort((a, b) => a.domain.localeCompare(b.domain));
    }

    // Limit
    if (displayLimit !== -1) {
      filtered = filtered.slice(0, displayLimit);
    }

    return filtered;
  }, [results, showAvailableOnly, sortBy, displayLimit]);

  if (!query && !isSearching) {
    return null;
  }

  return (
    <div className="w-full max-w-4xl mx-auto mt-12 space-y-4 pb-20">
      {errorMessage && (
        <div className="bg-destructive/10 border border-destructive/20 text-destructive px-6 py-4 rounded-xl flex items-center justify-between">
          <p className="font-medium text-sm">{errorMessage}</p>
        </div>
      )}

      {isSearching && (
        <div className="flex justify-center items-center py-12">
          <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      )}
      
      {!isSearching && results.length > 0 && (
        <div className="flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-2 pb-2 border-b border-border/50 pb-4">
            <div>
              <h2 className="text-xl font-bold">
                Results for <span className="text-primary">&quot;{query}&quot;</span>
              </h2>
              <p className="text-muted-foreground text-sm">
                Fetching live availability and pricing from Name.com
              </p>
            </div>
            {/* Filters */}
            <div className="flex items-center gap-3 bg-muted/30 p-1.5 rounded-xl border border-border/50 overflow-x-auto overflow-y-hidden scrollbar-hide">
              <div className="flex items-center gap-2 px-2 border-r border-border/50">
                <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">Filters:</span>
              </div>
              
              <label className="flex items-center gap-2 text-sm whitespace-nowrap cursor-pointer hover:text-primary transition-colors">
                <input 
                  type="checkbox" 
                  checked={showAvailableOnly}
                  onChange={(e) => setShowAvailableOnly(e.target.checked)}
                  className="rounded border-border text-primary focus:ring-primary/20 bg-background w-4 h-4"
                />
                Available Only
              </label>

              <CustomSelect
                value={sortBy}
                onChange={(val) => setSortBy(val as any)}
                options={[
                  { label: "Default Sort", value: "default" },
                  { label: "Price: Low to High", value: "price-asc" },
                  { label: "Price: High to Low", value: "price-desc" },
                  { label: "Name: A to Z", value: "name-asc" }
                ]}
              />

              <CustomSelect
                value={displayLimit}
                onChange={(val) => setDisplayLimit(Number(val))}
                options={[
                  { label: "Show 5", value: 5 },
                  { label: "Show 10", value: 10 },
                  { label: "Show 20", value: 20 },
                  { label: "Show All", value: -1 }
                ]}
              />
            </div>
          </div>
          
          <div className="flex flex-col gap-4">
            {displayedResults.length > 0 ? (
              displayedResults.map((result) => (
                <DomainCard key={result.domain} result={result} />
              ))
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                No domains match your filters.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
