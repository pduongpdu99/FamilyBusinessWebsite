'use client'

import dynamic from 'next/dynamic'
import SectionHeading from '@/components/common/SectionHeading'
import Container from '@/components/layout/Container'
import { Button } from '@/components/ui/button'
import { Phone, MapPin } from 'lucide-react'
import { BUSINESS_INFO } from '@/lib/const'

const MapEmbed = dynamic(() => import('@/components/common/MapEmbed'), {
  loading: () => <div className="bg-muted h-96 rounded-lg animate-pulse" />,
})

interface ContactSectionProps {
  locale: string
  title: string
  subtitle?: string
}

export default function ContactSection({
  locale,
  title,
  subtitle,
}: ContactSectionProps) {
  const phoneText = locale === 'vi' ? 'Gọi ngay' : 'Call Now'
  const addressText = locale === 'vi' ? 'Xem trên bản đồ' : 'View on Map'

  return (
    <section className="py-20 md:py-32 bg-background/50">
      <Container>
        <SectionHeading title={title} subtitle={subtitle} centered={true} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          {/* Left Side - Contact Info */}
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">
                {locale === 'vi' ? 'Thông Tin Liên Hệ' : 'Contact Information'}
              </h3>
              <p className="text-muted-foreground mb-8">
                {locale === 'vi'
                  ? 'Liên hệ với chúng tôi ngay hôm nay để biết thêm thông tin về dịch vụ của chúng tôi.'
                  : 'Reach out to us today to learn more about our services.'}
              </p>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">
                  {locale === 'vi' ? 'Số Điện Thoại' : 'Phone'}
                </p>
                <a
                  href={`tel:${BUSINESS_INFO.phoneNumber}`}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {BUSINESS_INFO.phoneNumberFormatted}
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="flex gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground mb-1">
                  {locale === 'vi' ? 'Địa Chỉ' : 'Address'}
                </p>
                <p className="text-muted-foreground">
                  {BUSINESS_INFO.fullAddress}
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button size="lg" asChild>
                <a href={`tel:${BUSINESS_INFO.phoneNumber}`}>{phoneText}</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_INFO.fullAddress)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {addressText}
                </a>
              </Button>
            </div>
          </div>

          {/* Right Side - Map */}
          <div className="h-96 md:h-[500px] rounded-lg overflow-hidden border border-border">
            <MapEmbed />
          </div>
        </div>
      </Container>
    </section>
  )
}
