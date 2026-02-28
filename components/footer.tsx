import { Mail, Phone, MapPin } from "lucide-react"

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

const services = [
  "Commercial Construction",
  "Residential Projects",
  "Infrastructure & Civil",
  "Renovation & Remodeling",
]

export function Footer() {
  return (
    <footer className="bg-foreground py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company info */}
          <div>
            <p className="font-heading text-lg font-bold text-background">
              APEX BUILDERS
            </p>
            <p className="mt-4 text-sm leading-relaxed text-background/60">
              Building with precision, integrity, and a commitment to excellence
              since 1998. Licensed, bonded, and insured.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-background">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-background/60 transition-colors hover:text-secondary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-background">
              Services
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-background/60">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-background">
              Contact Us
            </h3>
            <ul className="mt-4 flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                <span className="text-sm text-background/60">
                  1200 Industrial Blvd, Suite 300
                  <br />
                  Austin, TX 78701
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-secondary" />
                <a
                  href="tel:+15125551234"
                  className="text-sm text-background/60 transition-colors hover:text-secondary"
                >
                  (512) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-secondary" />
                <a
                  href="mailto:info@apexbuilders.com"
                  className="text-sm text-background/60 transition-colors hover:text-secondary"
                >
                  info@apexbuilders.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-background/10 pt-8 text-center">
          <p className="text-sm text-background/40">
            {"\u00A9"} 2026 Apex Builders. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
