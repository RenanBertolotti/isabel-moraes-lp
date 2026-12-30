import type { ReactNode } from 'react'
import { whatsappUrl } from '@/lib/whatsapp'

export function WhatsAppLink({ message, className, children }: { message: string; className?: string; children: ReactNode }) {
  return (
    <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}
