'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { BUSINESS_INFO, SITE_CONFIG } from '@/lib/const'
import Container from './Container'

interface FooterProps {
  locale: string
}

export default function Footer({ locale }: FooterProps) {
  const config = SITE_CONFIG[locale as 'vi' | 'en'] as any
  const t = useTranslations()

  return (
    <footer className="border-t border-border bg-background/50">
      <Container>
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Business Info */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                {locale === 'vi' ? 'Thông Tin Liên Hệ' : 'Contact Info'}
              </h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex gap-2">
                  <span className="font-medium text-foreground">📍</span>
                  <span>{BUSINESS_INFO.fullAddress}</span>
                </p>
                <p className="flex gap-2">
                  <span className="font-medium text-foreground">📞</span>
                  <a
                    href={`tel:${BUSINESS_INFO.phoneNumber}`}
                    className="hover:text-primary transition-colors"
                  >
                    {BUSINESS_INFO.phoneNumberFormatted}
                  </a>
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                {locale === 'vi' ? 'Dịch Vụ' : 'Services'}
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href={
                      locale === 'vi'
                        ? '/vi/sua-do-dien-gia-dung'
                        : '/en/home-appliance-repair'
                    }
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {locale === 'vi' ? 'Sửa Điện Gia Dụng' : 'Appliance Repair'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={
                      locale === 'vi' ? '/vi/noi-that-o-to' : '/en/car-interior'
                    }
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {locale === 'vi' ? 'Nội Thất Ô Tô' : 'Car Interior'}
                  </Link>
                </li>
                <li>
                  <Link
                    href={
                      locale === 'vi'
                        ? '/vi/kinh-doanh-chim-cut'
                        : '/en/quail-business'
                    }
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {locale === 'vi' ? 'Kinh Doanh Chim Cút' : 'Quail Business'}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Designer Credit */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">
                {locale === 'vi' ? 'Thiết Kế' : 'Design'}
              </h3>
              <p className="text-sm text-muted-foreground">
                {locale === 'vi' ? 'Thiết kế bởi' : 'Designed by'}{' '}
                <span className="font-medium text-foreground">
                  {BUSINESS_INFO.designer}
                </span>
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {BUSINESS_INFO.designerPhone}
              </p>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} {config.name}.{' '}
              {t('common.footer.allRights')}
            </p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
