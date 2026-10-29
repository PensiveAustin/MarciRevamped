import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { Agent } from "@/components/sections/Agent";
import { GetItSold } from "@/components/sections/GetItSold";
import { Search } from "@/components/sections/Search";
import { GallerySection } from "@/components/sections/GallerySection";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

// Section order mirrors the original homepage:
// hero → agent → get it sold → find your dream home → photo gallery → services → contact.
export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Agent />
        <GetItSold />
        <Search />
        <GallerySection />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
