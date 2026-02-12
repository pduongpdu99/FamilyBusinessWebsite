import Link from 'next/link'
import SectionHeading from '@/components/common/SectionHeading'
import Container from '@/components/layout/Container'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

interface Service {
  title: string
  description: string
  href: string
  icon: string
}

interface OtherServicesSectionProps {
  locale: string
  title: string
  services: Service[]
}

export default function OtherServicesSection({
  locale,
  title,
  services,
}: OtherServicesSectionProps) {
  return (
    <section className="py-20 md:py-32">
      <Container>
        <SectionHeading title={title} centered={true} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className="group relative overflow-hidden rounded-lg border border-border bg-card p-8 hover:border-primary/50 hover:shadow-lg transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <Button
                  variant="outline"
                  className="gap-2 group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  {locale === 'vi' ? 'Tìm hiểu thêm' : 'Learn More'}
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
