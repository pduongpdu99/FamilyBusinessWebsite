import { MAP_CONFIG } from '@/lib/const'

export default function MapEmbed() {
  return (
    <iframe
      src={MAP_CONFIG.embedUrl}
      width="100%"
      height="100%"
      style={{ border: 0, borderRadius: '0.5rem' }}
      allowFullScreen
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      title="Business Location Map"
    />
  )
}
