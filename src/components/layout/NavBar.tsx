"use client"

import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { LocaleSwitcher } from "./locale-switcher"
import { ThemeToggle } from "./theme-toggle"
import { ThemeToggleAdvanced } from "./theme-toggle-advanced"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function NavBar() {
  const t = useTranslations("Navigation")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-16">
          {/* Logo Section */}
          <div className="flex items-center gap-8">
            <Link 
              href="/" 
              className="group flex items-center gap-2 text-xl md:text-2xl font-bold bg-gradient-to-r from-primary via-primary/90 to-primary/70 bg-clip-text text-transparent hover:from-primary/90 hover:via-primary hover:to-primary transition-all duration-300"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg">
                <span className="text-primary-foreground font-bold text-sm md:text-base">NS</span>
              </div>
              <span className="hidden sm:inline">next starter kit</span>
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              <Link 
                href="/" 
                className="relative px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors duration-200 group"
              >
                <span className="relative z-10">{t("home")}</span>
                <span className="absolute inset-0 bg-primary/10 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-200 ease-out"></span>
              </Link>
              {/* Add more nav items here */}
            </nav>
          </div>
          
          {/* Right Section */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Desktop Controls */}
            <div className="hidden sm:flex items-center gap-2">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-muted/50">
                <ThemeToggle />
                <ThemeToggleAdvanced />
              </div>
              <div className="h-6 w-px bg-border/60"></div>
              <LocaleSwitcher />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-muted/80 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? "max-h-96 opacity-100 mb-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 space-y-3 border-t border-border/40 mt-2">
            {/* Mobile Navigation */}
            <Link
              href="/"
              className="block px-4 py-2.5 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-muted/50 rounded-lg transition-all duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t("home")}
            </Link>
            
            {/* Mobile Controls */}
            <div className="px-4 pt-3 space-y-3 border-t border-border/40">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground/60">Theme</span>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <ThemeToggleAdvanced />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground/60">Language</span>
                <LocaleSwitcher />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}