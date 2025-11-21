import Link from "next/link";
import Image from "next/image";
import { Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t-2 border-border bg-card">
      <div className="container px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="relative flex items-center justify-center w-8 h-8 border-2 border-foreground bg-white rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                <Image 
                  src="/prism-logo.png" 
                  alt="Prism Logo" 
                  width={32} 
                  height={32}
                  className="w-full h-full object-contain p-0.5"
                />
              </div>
              <span className="font-black text-xl tracking-tight">Prism</span>
            </div>
            <p className="text-sm text-muted-foreground font-medium leading-relaxed max-w-xs">
              Interactive learning platform for game theory and cognitive biases. Built with light & code.
            </p>
          </div>

          {/* Learn */}
          <div className="space-y-3">
            <h3 className="font-black text-sm uppercase tracking-wider">Learn</h3>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link href="/tracks" className="text-muted-foreground hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors">
                  All Tracks
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-muted-foreground hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/review" className="text-muted-foreground hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors">
                  Review Queue
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div className="space-y-3">
            <h3 className="font-black text-sm uppercase tracking-wider">About</h3>
            <ul className="space-y-2 text-sm font-medium">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors">
                  Our Mission
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted-foreground hover:text-foreground hover:underline decoration-2 underline-offset-4 transition-colors">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="space-y-3">
            <h3 className="font-black text-sm uppercase tracking-wider">Connect</h3>
            <div className="flex gap-3">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 border-foreground rounded-lg bg-background flex items-center justify-center shadow-[2px_2px_0px_0px_var(--color-foreground)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 border-foreground rounded-lg bg-background flex items-center justify-center shadow-[2px_2px_0px_0px_var(--color-foreground)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
            <p className="text-xs text-muted-foreground font-medium pt-2">
              Open source & free forever
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t-2 border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs md:text-sm text-muted-foreground font-medium">
            <p>© 2025 Prism. All rights reserved.</p>
            <p className="text-center sm:text-right">
              Made with ❤️ for curious minds
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

