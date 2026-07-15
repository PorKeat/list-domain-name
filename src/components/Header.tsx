import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 transition-colors duration-500">
      <div className="container mx-auto max-w-5xl flex h-24 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center group">
          <div className="relative h-16 w-48 sm:h-20 sm:w-56 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/logo/black-logo.png"
              alt="PES EXPO Logo"
              fill
              className="object-contain dark:hidden block"
              priority
            />
            <Image
              src="/logo/white-logo.png"
              alt="PES EXPO Logo"
              fill
              className="object-contain hidden dark:block"
              priority
            />
          </div>
        </Link>
        
        <div className="flex items-center space-x-4">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
