
"use client"

import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { LocaleSwitcher } from "./locale-switcher"
import { ThemeToggle } from "./theme-toggle"
import { ThemeToggleAdvanced } from "./theme-toggle-advanced"

export function Header() {
  const t = useTranslations("Navigation")

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link 
              href="/" 
              className="text-xl font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              next starter kit
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link 
                href="/" 
                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              >
                {t("home")}
              </Link>
            </nav>
          </div>
          
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <ThemeToggleAdvanced />
            <LocaleSwitcher />
          </div>
        </div>
      </div>
    </header>
  )
}