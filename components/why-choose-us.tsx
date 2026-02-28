import { ShieldCheck, Clock, Award, Users, Leaf, HeartHandshake } from "lucide-react"

const reasons = [
  {
    icon: ShieldCheck,
    title: "Uncompromising Safety",
    description: "Zero-tolerance safety culture with industry-leading protocols and continuous training.",
  },
  {
    icon: Award,
    title: "Quality Craftsmanship",
    description: "Every project meets rigorous quality standards backed by certified materials and skilled tradespeople.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "Reliable project timelines with transparent scheduling and proactive milestone management.",
  },
  {
    icon: Users,
    title: "Experienced Team",
    description: "150+ professionals with decades of combined experience across diverse construction disciplines.",
  },
  {
    icon: Leaf,
    title: "Sustainable Practices",
    description: "Eco-conscious building methods and materials that minimize environmental impact.",
  },
  {
    icon: HeartHandshake,
    title: "Client Partnership",
    description: "Collaborative approach ensuring your vision is realized through open communication and trust.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Our Advantage
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            <span className="text-balance">Why Choose Apex Builders</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            When you partner with us, you get more than a contractor. You get a
            team dedicated to delivering excellence at every stage.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div key={reason.title} className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/20">
                <reason.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-heading text-base font-semibold text-foreground">
                  {reason.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
