import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Projects } from "@/components/projects"
import { About } from "@/components/about"
import { WhyChooseUs } from "@/components/why-choose-us"
import { ContactCTA } from "@/components/contact-cta"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <About />
        <WhyChooseUs />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
