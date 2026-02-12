import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import ContactSection from '@/components/sections/ContactSection'
import CallButton from '@/components/common/CallButton'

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
    title: `${t('common.header.businessName')}`,
    description: t('contact.subtitle'),
  }
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params
  const t = await getTranslations()

  return (
    <>
      <ContactSection
        locale={locale}
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
      />

      <CallButton />
    </>
  )
}
