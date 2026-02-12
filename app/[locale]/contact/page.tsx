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
  const { locale } = await params
  const t = await getTranslations()

  return {
    title: `${t('title')} | Phạm Dương Repair Service`,
    description: t('subtitle'),
  }
}

export default async function ContactPageEn({ params }: PageProps) {
  const { locale } = await params
  const t = await getTranslations()

  return (
    <>
      <ContactSection
        locale={locale}
        title={t('title')}
        subtitle={t('subtitle')}
      />

      <CallButton />
    </>
  )
}
