'use client'
import React from 'react'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTranslations } from 'next-intl';


const TestDarkMode = () => {
  const t = useTranslations("testDarkMode")
  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Light mode card */}
          <Card>
            <CardHeader>
              <CardTitle>{t("light_mode_title")}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {t("light_mode_description")}
              </p>
              <Button>{t('light_mode_button')}</Button>
            </CardContent>
          </Card>

          {/* Dark mode card */}
          <Card>
            <CardHeader>
              <CardTitle>{t("dark_mode_title")}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {t("dark_mode_description")}
              </p>
              <Button variant="outline">{t("dark_mode_button")}</Button>
            </CardContent>
          </Card>
        </div>

        {/* Color showcase */}
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-6">{t('color_palette_title')}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="space-y-2">
              <div className="h-20 bg-primary rounded-lg" />
              <p className="text-sm font-medium">{t('primary')}</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-secondary rounded-lg" />
              <p className="text-sm font-medium">{t('secondary')}</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-accent rounded-lg" />
              <p className="text-sm font-medium">{t('accent')}</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-muted rounded-lg" />
              <p className="text-sm font-medium">{t('muted')}</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-destructive rounded-lg" />
              <p className="text-sm font-medium">{t('destructive')}</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-card border border-border rounded-lg" />
              <p className="text-sm font-medium">{t('card')}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default TestDarkMode