export interface Service {
  title: string
  description: string
  href: string
  icon: string
  image: string
}

export interface OtherServicesSectionProps {
  locale: string
  title: string
  services: Service[]
}
