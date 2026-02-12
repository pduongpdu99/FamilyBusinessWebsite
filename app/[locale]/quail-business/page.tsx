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
    title: `${t('services.quailBusiness.title')}`,
    description: t('services.quailBusiness.description'),
  }
}

export default async function QuailBusinessPageEn({ params }: PageProps) {
  const { locale } = await params
  const t = await getTranslations()

  const services = SERVICE_DATA.quailBusiness.services.map((s) =>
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
  ]

  const features = [
    {
      title: locale === 'vi' ? 'Chim Cút Chất Lượng Cao' : 'High Quality Birds',
      description:
        locale === 'vi'
          ? 'Chim cút khỏe mạnh, năng suất cao'
          : 'Healthy, high-producing quails',
      icon: '🐦',
    },
    {
      title: locale === 'vi' ? 'Tư Vấn Chuyên Môn' : 'Expert Consultation',
      description:
        locale === 'vi'
          ? 'Hướng dẫn nuôi dạy chuyên sâu'
          : 'In-depth farming guidance',
      icon: '📚',
    },
    {
      title: locale === 'vi' ? 'Chuồng Tiêu Chuẩn' : 'Standard Housing',
      description:
        locale === 'vi'
          ? 'Xây dựng chuồng theo tiêu chuẩn'
          : 'Professional housing construction',
      icon: '🏠',
    },
    {
      title: locale === 'vi' ? 'Thức Ăn Chất Lượng' : 'Quality Feed',
      description:
        locale === 'vi'
          ? 'Cung cấp thức ăn dinh dưỡng tối ưu'
          : 'Optimal nutrition for growth',
      icon: '🌾',
    },
    {
      title: locale === 'vi' ? 'Hỗ Trợ Kinh Doanh' : 'Business Support',
      description:
        locale === 'vi'
          ? 'Giúp bạn phát triển kinh doanh'
          : 'Help growing your business',
      icon: '📈',
    },
    {
      title: locale === 'vi' ? 'Mạng Lưới Khách Hàng' : 'Customer Network',
      description:
        locale === 'vi' ? 'Kết nối với nhà mua hàng' : 'Connect with buyers',
      icon: '🤝',
    },
  ]

  return (
    <>
      <HeroSection
        locale={locale}
        title={t('services.quailBusiness.title')}
        subtitle={t('services.quailBusiness.description')}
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
