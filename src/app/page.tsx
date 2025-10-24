import Image from "next/image";
import styles from "./page.module.css";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen">
      <Card className="w-96">
        <CardHeader>
          <CardTitle>Welcome to Next.js 15</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            With Tailwind CSS 4 & shadcn/ui
          </p>
          <Button className="items-center bg-primary">Get Started</Button>
        </CardContent>
      </Card>
    </main>
  );
}
