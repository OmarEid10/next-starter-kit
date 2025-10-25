"use client"

import { useTransition } from "react"
import { useLocale } from "next-intl"
import { useRouter, usePathname } from "@/i18n/navigation"
import { useTranslations } from "next-intl"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Languages } from "lucide-react"

export function LocaleSwitcher() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations("LanguageSwitcher")
  const [isPending, startTransition] = useTransition()

  const handleLocaleChange = (newLocale: string) => {
    if (newLocale === locale) return

    startTransition(() => {
      router.replace(pathname, { locale: newLocale })
    })
  }

  return (
    <Select
      value={locale}
      onValueChange={handleLocaleChange}
      disabled={isPending}
    >
      <SelectTrigger 
        className="w-28 h-9 border-border bg-background hover:bg-accent/50 transition-colors data-[state=open]:bg-accent"
        aria-label={t("label")}
      >
        <div className="flex items-center gap-2">
          <Languages className="h-4 w-4 text-muted-foreground" />
          <SelectValue />
        </div>
      </SelectTrigger>
      <SelectContent align="end" className="min-w-[100px]">
        <SelectItem value="en" className="cursor-pointer text-sm">
          {t("english")}
        </SelectItem>
        <SelectItem value="ar" className="cursor-pointer text-sm">
          {t("arabic")}
        </SelectItem>
      </SelectContent>
    </Select>
  )
}