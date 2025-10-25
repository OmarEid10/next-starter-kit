"use client"

import { useTransition } from "react"
import { useLocale } from "next-intl"
import { useRouter, usePathname } from "@/i18n/navigation"
import { useTranslations } from "next-intl"

export function LocaleSwitcher() {
  const locale = useLocale() // current locale
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations("LanguageSwitcher") //LanguageSwitcher form messages (en or ar)
  const [isPending, startTransition] = useTransition()

  const handleLocaleChange = (newLocale: string) => {
    if (newLocale === locale) return

    startTransition(() => {
      router.replace(pathname, { locale: newLocale })
    })
  }

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="locale-select" className="text-sm font-medium">
        {t("label")}:
      </label>
      <select
        id="locale-select"
        value={locale}
        onChange={(e) => handleLocaleChange(e.target.value)}
        disabled={isPending}
        className="px-3 py-2 rounded-md border border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground disabled:opacity-50 cursor-pointer transition-colors"
      >
        <option value="en">{t("english")}</option>
        <option value="ar">{t("arabic")}</option>
      </select>
    </div>
  )
}
