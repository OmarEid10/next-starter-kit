'use client';
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export function Hero() {

  const t = useTranslations("hero")

  const handleGetStarted = () => {
    window.open('https://github.com/OmarEid10/next-starter-kit', '_blank')
  }

  return (
    <section id="home" className="relative bg-background min-h-screen flex items-center overflow-hidden -mt-16 pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <Badge 
            variant="secondary" 
            className="mb-8 animate-fade-in px-4 py-2 text-sm font-medium"
          >
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-foreground opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-foreground"></span>
            </span>
            {t('badge')}
          </Badge>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance animate-fade-in-up">
            {t('title')}
          </h1>

          {/* Subheading */}
          <Card className="mb-10 max-w-2xl mx-auto animate-fade-in-up animation-delay-200 border-0 bg-transparent">
            <CardContent className="p-0">
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed text-pretty pt-6">
                {t('description')}
              </p>
            </CardContent>
          </Card>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-400">
            <Button 
              size="lg" 
              className="text-base px-8 py-6 group"
              onClick={handleGetStarted}
            >
              {t('getCode')}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>

        </div>
      </div>

    </section>
  )
}