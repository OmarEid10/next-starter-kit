"use client"

import { useTranslations } from "next-intl"
import Link from "next/link"

export function Footer() {
  const t = useTranslations("Footer")

  return (
    <footer className="border-t border-border bg-muted/50 py-6">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm text-muted-foreground">{t("description")}</p>
          <p className="text-xs text-muted-foreground/80">
            {t.rich("copyright", {
              link: (chunks) => (
                <Link 
                  href="https://www.linkedin.com/in/omar-eid-769603287/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="underline hover:text-foreground transition-colors"
                >
                  {chunks}
                </Link>
              )
            })}
          </p>
        </div>
      </div>
    </footer>
  )
}