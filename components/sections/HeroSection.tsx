'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Container from '@/components/layout/Container'

interface HeroSectionProps {
  locale: string
  title: string
  subtitle: string
  ctaText: string
  ctaHref: string
}

export default function HeroSection({
  locale,
  title,
  subtitle,
  ctaText,
  ctaHref,
}: HeroSectionProps) {
  const router = useRouter()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 md:py-32">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full -ml-48 -mb-48 blur-3xl" />

      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
            {title}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed text-balance">
            {subtitle}
          </p>
          {/* <Button
            size="lg"
            className="gap-2"
            onClick={() => router.push(ctaHref)}
          >
            {ctaText}
          </Button> */}
        </div>
      </Container>
    </section>
  )
}
