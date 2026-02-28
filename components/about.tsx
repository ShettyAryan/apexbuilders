import Image from "next/image"

const stats = [
  { value: "25+", label: "Years of Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "150+", label: "Team Members" },
  { value: "98%", label: "Client Satisfaction" },
]

export function About() {
  return (
    <section id="about" className="bg-muted py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src="/images/about-construction.jpeg"
              alt="Construction team reviewing blueprints on site"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
              About Our Company
            </p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              <span className="text-balance">Trusted Builders for Over Two Decades</span>
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Since 1998, Apex Builders has been delivering exceptional
              construction services across the region. Our commitment to quality
              craftsmanship, safety, and client satisfaction has made us a
              preferred partner for projects of all scales.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We bring together experienced engineers, skilled tradespeople, and
              innovative project managers to ensure every build meets the
              highest standards of excellence.
            </p>

            {/* Stats grid */}
            <div className="mt-8 grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-3xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
