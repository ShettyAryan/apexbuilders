import Image from "next/image"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[600px] items-center overflow-hidden lg:min-h-[700px]">
      {/* Background image */}
      <Image
        src="/images/hero-construction.jpeg"
        alt=""
        fill
        className="object-cover"
        priority
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-foreground/70" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-secondary">
            Trusted Since 1998
          </p>
          <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight text-background md:text-5xl lg:text-6xl">
            <span className="text-balance">Building the Future with Precision</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-background/80">
            From commercial high-rises to residential developments, we deliver
            quality construction on time and within budget.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90" asChild>
              <a href="#projects">View Projects</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-background/40 bg-transparent text-background hover:bg-background/10 hover:text-background"
              asChild
            >
              <a href="#contact">Contact Us</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
