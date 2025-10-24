"use client"

import { useTheme } from "next-themes"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react"

interface ColorToken {
  name: string
  variable: string
  description: string
}

const colorTokens: ColorToken[] = [
  { name: "Background", variable: "--background", description: "Main background color" },
  { name: "Foreground", variable: "--foreground", description: "Main text color" },
  { name: "Card", variable: "--card", description: "Card background" },
  { name: "Card Foreground", variable: "--card-foreground", description: "Card text" },
  { name: "Primary", variable: "--primary", description: "Primary action color" },
  { name: "Primary Foreground", variable: "--primary-foreground", description: "Primary text" },
  { name: "Secondary", variable: "--secondary", description: "Secondary action color" },
  { name: "Secondary Foreground", variable: "--secondary-foreground", description: "Secondary text" },
  { name: "Muted", variable: "--muted", description: "Muted background" },
  { name: "Muted Foreground", variable: "--muted-foreground", description: "Muted text" },
  { name: "Accent", variable: "--accent", description: "Accent color" },
  { name: "Accent Foreground", variable: "--accent-foreground", description: "Accent text" },
  { name: "Destructive", variable: "--destructive", description: "Destructive action" },
  { name: "Border", variable: "--border", description: "Border color" },
  { name: "Input", variable: "--input", description: "Input background" },
  { name: "Ring", variable: "--ring", description: "Focus ring color" },
]

const chartColors: ColorToken[] = [
  { name: "Chart 1", variable: "--chart-1", description: "Chart color 1" },
  { name: "Chart 2", variable: "--chart-2", description: "Chart color 2" },
  { name: "Chart 3", variable: "--chart-3", description: "Chart color 3" },
  { name: "Chart 4", variable: "--chart-4", description: "Chart color 4" },
  { name: "Chart 5", variable: "--chart-5", description: "Chart color 5" },
]

const sidebarColors: ColorToken[] = [
  { name: "Sidebar", variable: "--sidebar", description: "Sidebar background" },
  { name: "Sidebar Foreground", variable: "--sidebar-foreground", description: "Sidebar text" },
  { name: "Sidebar Primary", variable: "--sidebar-primary", description: "Sidebar primary" },
  { name: "Sidebar Accent", variable: "--sidebar-accent", description: "Sidebar accent" },
  { name: "Sidebar Border", variable: "--sidebar-border", description: "Sidebar border" },
]

function ColorSwatch({ token }: { token: ColorToken }) {
  const [colorValue, setColorValue] = useState<string>("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const value = getComputedStyle(document.documentElement).getPropertyValue(token.variable).trim()
    setColorValue(value)
  }, [token.variable])

  if (!mounted) {
    return <div className="h-12 w-12 rounded-lg bg-muted animate-pulse" />
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <div
          className="h-12 w-12 rounded-lg border border-border shadow-sm flex-shrink-0"
          style={{
            backgroundColor: `oklch(${colorValue})`,
          }}
          aria-label={`${token.name} color swatch`}
        />
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm">{token.name}</p>
          <p className="text-xs text-muted-foreground">{token.description}</p>
          <code className="text-xs font-mono text-muted-foreground break-all">{colorValue || "loading..."}</code>
        </div>
      </div>
    </div>
  )
}

export function ColorPalette() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="text-muted-foreground">Loading palette...</div>
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-2">Color Palette</h2>
        <p className="text-muted-foreground">
          Current theme: <span className="font-semibold capitalize">{resolvedTheme}</span>
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Core Colors</CardTitle>
          <CardDescription>Main design tokens used throughout the application</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {colorTokens.map((token) => (
              <ColorSwatch key={token.variable} token={token} />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Chart Colors</CardTitle>
          <CardDescription>Colors used for data visualization and charts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {chartColors.map((token) => (
              <ColorSwatch key={token.variable} token={token} />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sidebar Colors</CardTitle>
          <CardDescription>Colors specific to sidebar components</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sidebarColors.map((token) => (
              <ColorSwatch key={token.variable} token={token} />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
