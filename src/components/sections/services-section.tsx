import { MotionReveal } from "@/components/ui/motion-reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { portfolio } from "@/data/portfolio";

export function ServicesSection() {
  return (
    <section id="services" className="relative overflow-x-clip px-4 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto w-full max-w-6xl min-w-0">
        <SectionHeading eyebrow="Freelance Services" title="Practical help for your website" />
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.services.map((service, index) => (
            <MotionReveal key={service.name} delay={index * 0.05}>
              <article className="h-full min-w-0 rounded-[1.5rem] border border-[#A78BFA]/25 bg-white/[0.06] p-5 shadow-lg shadow-purple-950/25 backdrop-blur-xl sm:p-6">
                <h3 className="break-words text-lg font-semibold text-white">{service.name}</h3>
                <p className="mt-3 text-sm leading-6 text-[#C7C7D9]">{service.description}</p>
                <div className="mt-5 flex flex-wrap gap-2" aria-label={`Technologies for ${service.name}`}>
                  {service.technologies.map((technology) => (
                    <span key={technology} className="max-w-full break-words rounded-full border border-[#A78BFA]/25 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-[#C7C7D9]">
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
