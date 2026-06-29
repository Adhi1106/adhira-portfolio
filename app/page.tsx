import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ScrollToTop } from "@/components/ScrollToTop";
import { PageIntro } from "@/components/PageIntro";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Community } from "@/components/Community";
import { Beyond } from "@/components/Beyond";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <PageIntro />
      <Background />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Skills />
        <Projects />
        <Community />
        <Beyond />
        <Contact />
        <Footer />
      </main>

      <ScrollToTop />
    </>
  );
}
