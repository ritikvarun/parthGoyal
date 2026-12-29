import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ClientLogos from "@/components/ClientLogos";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Deliverables from "@/components/Deliverables";
import Services from "@/components/Services";
import WhyChooseMe from "@/components/WhyChooseMe";
import WorkProcess from "@/components/WorkProcess";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Solutions from "@/components/Solutions";
import Testimonials from "@/components/Testimonials";
import Skills from "@/components/Skills";
import Certification from "@/components/Certification";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main id="main-content" className="relative">
      <Navbar />
      <Hero />
      <ClientLogos />
      <Stats />
      <About />
      <Deliverables />
      <Services />
      <WhyChooseMe />
      <WorkProcess />
      <Experience />
      <Projects />
      <Solutions />
      <Testimonials />
      <Skills />
      <Certification />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
