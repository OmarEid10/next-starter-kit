'use client'
import React from 'react'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ThemeToggleAdvanced } from "@/components/layout/theme-toggle-advanced";

const TestDarkMode = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header with theme toggle */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Dark Mode Demo</h1>
          <div className="flex gap-2">
            <ThemeToggle />
            <ThemeToggleAdvanced />
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Light mode card */}
          <Card>
            <CardHeader>
              <CardTitle>Light Mode</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                This card looks great in light mode with proper contrast and readability.
              </p>
              <Button>Light Mode Button</Button>
            </CardContent>
          </Card>

          {/* Dark mode card */}
          <Card>
            <CardHeader>
              <CardTitle>Dark Mode</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Switch to dark mode to see how the colors adapt automatically.
              </p>
              <Button variant="outline">Dark Mode Button</Button>
            </CardContent>
          </Card>
        </div>

        {/* Color showcase */}
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-6">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="space-y-2">
              <div className="h-20 bg-primary rounded-lg" />
              <p className="text-sm font-medium">Primary</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-secondary rounded-lg" />
              <p className="text-sm font-medium">Secondary</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-accent rounded-lg" />
              <p className="text-sm font-medium">Accent</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-muted rounded-lg" />
              <p className="text-sm font-medium">Muted</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-destructive rounded-lg" />
              <p className="text-sm font-medium">Destructive</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-card border border-border rounded-lg" />
              <p className="text-sm font-medium">Card</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default TestDarkMode