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
    title: `${t('services.carInterior.title')}`,
    description: t('services.carInterior.description'),
  }
}

export default async function CarInteriorPageEn({ params }: PageProps) {
  const { locale } = await params
  const t = await getTranslations()

  const services = SERVICE_DATA.carInterior.services.map((s) =>
    locale === 'vi' ? s.vi : s.en,
  )

  const otherServices = [
    {
      title: locale === 'vi' ? 'Sửa Đồ Điện Gia Dụng' : 'Home Appliance Repair',
      description:
        locale === 'vi'
          ? 'Sửa chữa chuyên nghiệp cho tất cả loại thiết bị gia dụng'
          : 'Professional repair services for all home appliances',
      href:
        locale === 'vi'
          ? '/vi/sua-do-dien-gia-dung'
          : '/en/home-appliance-repair',
      icon: '🔧',
      // Ảnh thật (sau này thay bằng file local hoặc external)
      image: '/images/services/appliance-repair.jpg', // hoặc URL từ Unsplash/iStock
      // Placeholder gray nếu chưa có ảnh thật
      placeholderImage:
        'https://via.placeholder.com/400x300/eeeeee/cccccc?text=Appliance+Repair',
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
      title: locale === 'vi' ? 'Thiết Kế Chuyên Nghiệp' : 'Professional Design',
      description:
        locale === 'vi'
          ? 'Đội ngũ thiết kế có kinh nghiệm'
          : 'Experienced design team',
      icon: '🎨',
    },
    {
      title: locale === 'vi' ? 'Chất Liệu Cao Cấp' : 'Premium Materials',
      description:
        locale === 'vi'
          ? 'Sử dụng chất liệu tốt nhất'
          : 'Only the finest materials',
      icon: '✨',
    },
    {
      title: locale === 'vi' ? 'Thi Công Tỉ Mỉ' : 'Attention to Detail',
      description:
        locale === 'vi'
          ? 'Chú ý đến từng chi tiết'
          : 'Meticulous craftsmanship',
      icon: '🔍',
    },
    {
      title: locale === 'vi' ? 'Tiêu Chuẩn Cao' : 'High Standards',
      description:
        locale === 'vi'
          ? 'Tuân theo các tiêu chuẩn quốc tế'
          : 'International standards',
      icon: '⭐',
    },
    {
      title: locale === 'vi' ? 'Bảo Hành Dài Hạn' : 'Long Warranty',
      description:
        locale === 'vi'
          ? 'Bảo hành dài hạn cho công việc'
          : 'Extended warranty on all work',
      icon: '🛡️',
    },
    {
      title: locale === 'vi' ? 'Hỗ Trợ Liên Tục' : 'Ongoing Support',
      description:
        locale === 'vi'
          ? 'Hỗ trợ sau khi hoàn thành'
          : 'Support after completion',
      icon: '👌',
    },
  ]

  return (
    <>
      <HeroSection
        locale={locale}
        title={t('services.carInterior.title')}
        subtitle={t('services.carInterior.description')}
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
