import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import HeroSection from '@/components/sections/HeroSection'
import OtherServicesSection from '@/components/sections/OtherServicesSection'
import ContactSection from '@/components/sections/ContactSection'
import CallButton from '@/components/common/CallButton'
import { SITE_CONFIG } from '@/lib/const'

interface HomePageProps {
  params: Promise<{
    locale: string
  }>
}

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params
  const config = SITE_CONFIG[locale as 'vi' | 'en'] as any
  const t = await getTranslations()

  return {
    title: `${config.name} | ${t('home.hero.title')}`,
    description: config.description,
  }
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  const t = await getTranslations()

  const services = [
    {
      title: locale === 'vi' ? 'Sửa Đồ Điện Gia Dụng' : 'Home Appliance Repair',
      description:
        locale === 'vi'
          ? 'Sửa chữa chuyên nghiệp cho tất cả loại thiết bị gia dụng'
          : 'Professional repair services for all home appliances',
      href:
        locale === 'vi'
          ? '/vi/home-appliance-repair'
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

  return (
    <>
      <HeroSection
        locale={locale}
        title={t('home.hero.title')}
        subtitle={t('home.hero.subtitle')}
        ctaText={t('home.hero.cta')}
        ctaHref={
          locale === 'vi'
            ? '/vi/home-appliance-repair'
            : '/en/home-appliance-repair'
        }
      />

      <OtherServicesSection
        locale={locale}
        title={locale === 'vi' ? 'Các Dịch Vụ Của Chúng Tôi' : 'Our Services'}
        services={services}
      />

      <ContactSection
        locale={locale}
        title={locale === 'vi' ? 'Liên Hệ Với Chúng Tôi' : 'Get In Touch'}
        subtitle={
          locale === 'vi'
            ? 'Chúng tôi sẵn sàng trả lời bất kỳ câu hỏi nào'
            : "We're ready to answer any of your questions"
        }
      />

      <CallButton />
    </>
  )
}
