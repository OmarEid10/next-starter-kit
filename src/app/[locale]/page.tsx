import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import TestDarkMode from "@/components/layout/TestDarkMode";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <TestDarkMode />
      </main>
      <Footer />
    </div>
  );
}