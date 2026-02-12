'use client'

import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { BUSINESS_INFO } from '@/lib/const'

export default function CallButton() {
  return (
    <a href={`tel:${BUSINESS_INFO.phoneNumber}`}>
      <Button
        size="icon"
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl z-50"
        aria-label="Call us"
      >
        <Phone className="h-6 w-6" />
      </Button>
    </a>
  )
}
