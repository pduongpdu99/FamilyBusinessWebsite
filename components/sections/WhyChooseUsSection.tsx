import SectionHeading from '@/components/common/SectionHeading'
import Container from '@/components/layout/Container'
import { Check } from 'lucide-react'

interface WhyChooseUsSectionProps {
  locale: string
  title: string
  subtitle?: string
  features: {
    title: string
    description: string
    icon?: string
  }[]
}

export default function WhyChooseUsSection({
  locale,
  title,
  subtitle,
  features,
}: WhyChooseUsSectionProps) {
  return (
    <section className="py-20 md:py-32 bg-background/50">
      <Container>
        <SectionHeading title={title} subtitle={subtitle} centered={true} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 p-6 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all"
            >
              <div className="flex items-start gap-4">
                {feature.icon ? (
                  <span className="text-2xl flex-shrink-0">{feature.icon}</span>
                ) : (
                  <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-2">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
