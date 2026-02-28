import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const projects = [
  {
    image: "/images/project-1.jpeg",
    title: "Meridian Office Tower",
    description: "A 32-story commercial office complex featuring sustainable design and LEED Gold certification.",
  },
  {
    image: "/images/project-2.jpeg",
    title: "Parkview Residences",
    description: "Luxury residential development with 120 units, rooftop amenities, and panoramic city views.",
  },
  {
    image: "/images/project-3.jpeg",
    title: "Westfield Distribution Hub",
    description: "200,000 sq ft state-of-the-art logistics facility with automated loading systems.",
  },
  {
    image: "/images/project-4.jpeg",
    title: "Riverside Medical Center",
    description: "Full-service healthcare facility with 250 beds, designed for patient comfort and operational efficiency.",
  },
  {
    image: "/images/project-5.jpeg",
    title: "Harbor Retail Plaza",
    description: "Mixed-use retail and entertainment center spanning 150,000 sq ft of premium commercial space.",
  },
  {
    image: "/images/project-6.jpeg",
    title: "Eastgate Bridge",
    description: "2.4-mile cable-stayed bridge connecting two major urban corridors, completed in 18 months.",
  },
]

export function Projects() {
  return (
    <section id="projects" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
            Our Portfolio
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            <span className="text-balance">Featured Projects</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Explore a selection of our most notable builds across commercial,
            residential, and infrastructure sectors.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="group overflow-hidden border-border transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
