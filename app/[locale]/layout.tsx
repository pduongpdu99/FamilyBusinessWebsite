import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LOCALES } from '@/i18n'
import { SITE_CONFIG } from '@/lib/const'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: SITE_CONFIG.en.name,
  description: SITE_CONFIG.en.description,
}

interface LocaleLayoutProps {
  children: React.ReactNode
  params: Promise<{
    locale: string
  }>
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params

  if (!LOCALES.includes(locale as any)) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer locale={locale} />
    </div>
  )
}
