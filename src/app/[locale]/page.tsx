import { Hero } from "@/components/layout/Hero";
import { Footer } from "@/components/layout/footer";
import TestDarkMode from "@/components/layout/TestDarkMode";
import { NavBar } from "@/components/layout/NavBar";

export default function Home() {
  return (

    <div className="min-h-screen  flex flex-col">
      <NavBar />

      <main className="min-h-screen flex flex-col">
        <Hero/>
        <TestDarkMode/>
      </main>
      <Footer />
    </div>
  );
}