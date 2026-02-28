import { Button } from "@/components/ui/button"

export function ContactCTA() {
  return (
    <section id="contact" className="bg-primary py-20">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="font-heading text-3xl font-bold tracking-tight text-primary-foreground md:text-4xl">
          <span className="text-balance">{"Let\u2019s Build Something Great Together"}</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
          Whether you have a project in mind or need expert guidance, our team
          is ready to help you break ground.
        </p>
        <div className="mt-8">
          <Button
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
          >
            Request a Quote
          </Button>
        </div>
      </div>
    </section>
  )
}
