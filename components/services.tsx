import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Home, HardHat, Wrench } from "lucide-react"

const services = [
  {
    icon: Building2,
    title: "Commercial Construction",
    description:
      "Office towers, retail centers, and mixed-use developments built to the highest standards of quality and efficiency.",
  },
  {
    icon: Home,
    title: "Residential Projects",
    description:
      "Custom homes, apartment complexes, and housing developments designed for modern living and lasting value.",
  },
  {
    icon: HardHat,
    title: "Infrastructure & Civil",
    description:
      "Roads, bridges, utilities, and public works projects that form the backbone of thriving communities.",
  },
  {
    icon: Wrench,
    title: "Renovation & Remodeling",
    description:
      "Expert renovation services that breathe new life into existing structures while preserving their character.",
  },
]

export function Services() {
  return (
    <section id="services" className="bg-muted py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            What We Do
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            <span className="text-balance">Our Services</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Comprehensive construction solutions tailored to meet the unique demands
            of every project, from concept to completion.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group border-transparent bg-background transition-shadow hover:shadow-lg"
            >
              <CardHeader>
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-lg font-semibold text-foreground">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
