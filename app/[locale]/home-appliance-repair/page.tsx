import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import HeroSection from '@/components/sections/HeroSection'
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection'
import OtherServicesSection from '@/components/sections/OtherServicesSection'
import ContactSection from '@/components/sections/ContactSection'
import CallButton from '@/components/common/CallButton'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/common/SectionHeading'
import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { SERVICE_DATA } from '@/lib/const'

interface PageProps {
  params: Promise<{
    locale: string
  }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const t = await getTranslations()

  return {
    title: `${t('services.appliance.title')}`,
    description: t('services.appliance.description'),
  }
}

export default async function ApplianceRepairPageEn({ params }: PageProps) {
  const { locale } = await params
  const t = await getTranslations()

  const services = SERVICE_DATA.appliance.services.map((s) =>
    locale === 'vi' ? s.vi : s.en,
  )

  const otherServices = [
    {
      title: locale === 'vi' ? 'Nội Thất Ô Tô' : 'Car Interior',
      description:
        locale === 'vi'
          ? 'Thiết kế và lắp đặt nội thất ô tô cao cấp'
          : 'Premium car interior design and installation',
      href: locale === 'vi' ? '/vi/car-interior' : '/en/car-interior',
      icon: '🚗',
      image: '/images/services/car-interior.jpg',
      placeholderImage:
        'https://via.placeholder.com/400x300/eeeeee/cccccc?text=Car+Interior',
    },
    {
      title: locale === 'vi' ? 'Kinh Doanh Chim Cút' : 'Quail Business',
      description:
        locale === 'vi'
          ? 'Hỗ trợ kinh doanh nuôi và bán chim cút'
          : 'Support for quail farming and sales business',
      href: locale === 'vi' ? '/vi/quail-business' : '/en/quail-business',
      icon: '🐦',
      image: '/images/services/quail-farm.jpg',
      placeholderImage:
        'https://via.placeholder.com/400x300/eeeeee/cccccc?text=Quail+Business',
    },
  ]

  const features = [
    {
      title: locale === 'vi' ? 'Thợ Lành Nghề' : 'Expert Technicians',
      description:
        locale === 'vi'
          ? 'Đội ngũ kỹ thuật viên có kinh nghiệm với chứng chỉ chuyên môn'
          : 'Experienced technicians with professional certifications',
      icon: '🔧',
    },
    {
      title: locale === 'vi' ? 'Bảo Hành Đầy Đủ' : 'Full Warranty',
      description:
        locale === 'vi'
          ? 'Tất cả công việc sửa chữa được bảo hành theo tiêu chuẩn'
          : 'All repairs backed by comprehensive warranty',
      icon: '✓',
    },
    {
      title: locale === 'vi' ? 'Giá Cạnh Tranh' : 'Competitive Pricing',
      description:
        locale === 'vi'
          ? 'Giá dịch vụ hợp lý và minh bạch'
          : 'Fair and transparent pricing',
      icon: '💰',
    },
    {
      title: locale === 'vi' ? 'Dịch Vụ Nhanh' : 'Quick Service',
      description:
        locale === 'vi'
          ? 'Xử lý nhanh các sự cố để bạn sớm có thiết bị hoạt động'
          : 'Fast turnaround to get your appliances working again',
      icon: '⚡',
    },
    {
      title: locale === 'vi' ? 'Sỵn Hàng Phụ Tùng' : 'Parts in Stock',
      description:
        locale === 'vi'
          ? 'Có sẵn phụ tùng chính hãng'
          : 'Genuine parts readily available',
      icon: '📦',
    },
    {
      title: locale === 'vi' ? 'Hỗ Trợ 24/7' : '24/7 Support',
      description:
        locale === 'vi'
          ? 'Sẵn sàng giúp đỡ bất kỳ lúc nào'
          : 'Ready to help anytime you need',
      icon: '📞',
    },
  ]

  return (
    <>
      <HeroSection
        locale={locale}
        title={t('services.appliance.title')}
        subtitle={t('services.appliance.description')}
        ctaText={locale === 'vi' ? 'Gọi Ngay' : 'Call Now'}
        ctaHref={`tel:+84905773065`}
      />

      {/* Services List */}
      <section className="py-20 md:py-32">
        <Container>
          <SectionHeading
            title={
              locale === 'vi' ? 'Các Dịch Vụ Của Chúng Tôi' : 'Our Services'
            }
            centered={true}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
            {services.map((service, index) => (
              <Card
                key={index}
                className="hover:border-primary/50 transition-colors"
              >
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-3">
                    <span>✓</span>
                    {service}
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUsSection
        locale={locale}
        title={locale === 'vi' ? 'Tại Sao Chọn Chúng Tôi' : 'Why Choose Us'}
        features={features}
      />

      {/* Other Services */}
      <OtherServicesSection
        locale={locale}
        title={locale === 'vi' ? 'Các Dịch Vụ Khác' : 'Other Services'}
        services={otherServices}
      />

      {/* Contact */}
      <ContactSection
        locale={locale}
        title={locale === 'vi' ? 'Liên Hệ Ngay' : 'Get In Touch'}
        subtitle={
          locale === 'vi'
            ? 'Hãy liên hệ với chúng tôi để biết thêm thông tin'
            : 'Contact us today to learn more'
        }
      />

      <CallButton />
    </>
  )
}
