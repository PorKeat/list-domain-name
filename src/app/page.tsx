"use client";

import { useState, useCallback } from "react";
import { Header } from "@/components/Header";
import { DomainSearch } from "@/components/DomainSearch";
import { DomainList } from "@/components/DomainList";
import { motion } from "framer-motion";

export default function Home() {
  const [activeQuery, setActiveQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = useCallback((query: string) => {
    setActiveQuery(query);
    // Real loading state is handled by the DomainList component's fetch request
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col relative overflow-hidden transition-colors duration-500">
      <Header />
      <main className="flex-1 flex flex-col items-center pt-20 md:pt-28 px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="text-center space-y-4 max-w-3xl mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Discover your perfect domain
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Search, compare pricing, and secure your online identity seamlessly with Name.com.
          </p>
        </div>

        <DomainSearch onSearch={handleSearch} isLoading={isSearching} />

        <div className="w-full">
          <DomainList query={activeQuery} />
        </div>
      </main>
    </div>
  );
}
