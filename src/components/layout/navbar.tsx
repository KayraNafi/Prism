"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 md:h-16 max-w-screen-2xl items-center px-4">
        <div className="flex items-center flex-1">
          <Link href="/" className="flex items-center space-x-2 group mr-4 md:mr-6">
            <div className="relative flex items-center justify-center w-7 h-7 md:w-8 md:h-8 border-2 border-foreground bg-white rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:translate-y-0.5 group-hover:translate-x-0.5 group-hover:shadow-none transition-all overflow-hidden">
               <Image 
                 src="/prism-logo.png" 
                 alt="Prism Logo" 
                 width={32} 
                 height={32}
                 className="w-full h-full object-contain p-0.5"
                 priority
               />
            </div>
            <span className="font-black text-lg md:text-xl tracking-tight">
              Prism
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-bold text-muted-foreground">
            <Link href="/tracks" className="transition-colors hover:text-foreground hover:underline decoration-2 underline-offset-4">
              Tracks
            </Link>
            <Link href="/about" className="transition-colors hover:text-foreground hover:underline decoration-2 underline-offset-4">
              About
            </Link>
          </nav>
        </div>
        
        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-3 lg:space-x-4">
          <ThemeToggle />
          <Button variant="ghost" size="sm" className="hidden lg:inline-flex">
            Sign In
          </Button>
          <Button size="sm" variant="retro" className="bg-accent text-accent-foreground hover:bg-accent/90 text-xs lg:text-sm">
            Play as Guest
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center space-x-2">
          <ThemeToggle />
          <Button size="sm" variant="retro" className="bg-accent text-accent-foreground hover:bg-accent/90 text-xs h-8 px-3">
            Play
          </Button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center w-8 h-8 border-2 border-foreground rounded bg-card hover:bg-muted transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t-2 border-border bg-background">
          <nav className="container px-4 py-4 flex flex-col space-y-3">
            <Link 
              href="/tracks" 
              className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Tracks
            </Link>
            <Link 
              href="/about" 
              className="text-sm font-bold text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </Link>
            <div className="pt-2 border-t-2 border-border">
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full justify-start"
                onClick={() => setMobileMenuOpen(false)}
              >
                Sign In
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
