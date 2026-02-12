import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

interface ServiceCardProps {
  title: string
  description: string
  href: string
  icon?: string
  image?: string
  locale?: string
}

export default function ServiceCard({
  title,
  description,
  href,
  icon,
  image,
  locale = 'en',
}: ServiceCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-shadow h-full">
      <CardHeader>
        {icon && <div className="text-4xl mb-4">{icon}</div>}
        <CardTitle className="group-hover:text-primary transition-colors">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
        <Button
          variant="outline"
          className="w-full mt-auto gap-2 group-hover:bg-primary group-hover:text-primary-foreground"
          asChild
        >
          <Link href={href}>
            {locale === 'vi' ? 'Tìm hiểu thêm' : 'Learn More'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
