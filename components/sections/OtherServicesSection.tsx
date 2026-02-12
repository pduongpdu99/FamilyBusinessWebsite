import Link from 'next/link'
import SectionHeading from '@/components/common/SectionHeading'
import Container from '@/components/layout/Container'
import { Fragment } from 'react/jsx-runtime'
import Image from 'next/image'
import { OtherServicesSectionProps } from '@/common/interface'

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
            <Fragment key={`service-${index}`}>
              <Link
                key={index}
                href={service.href}
                className="group relative overflow-hidden rounded-lg border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div key={service.href} className="service-card">
                  <div className="image-container relative h-48 overflow-hidden rounded-t-lg bg-gray-200">
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        priority={false}
                      />
                    ) : (
                      // Placeholder gray skeleton-style
                      <div className="w-full h-full bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse" />
                      // Hoặc dùng placeholder URL
                      // <Image src={service.placeholderImage} alt="Placeholder" fill className="object-cover opacity-70" />
                    )}
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold">{service.title}</h3>
                    <p className="mt-2 text-gray-600">{service.description}</p>
                    {/* icon nếu muốn giữ */}
                    {/* <div className="text-4xl mt-4">{service.icon}</div> */}
                  </div>
                </div>
              </Link>
            </Fragment>
          ))}
        </div>
      </Container>
    </section>
  )
}
