import { WHATSAPP_ORDER_URL } from '@/lib/constants'
import { WhatsAppIcon } from './WhatsAppIcon'

export function WhatsAppFloatingButton() {
  return (
    <a
      href={WHATSAPP_ORDER_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-[#0F7A3D] text-white shadow-warm-lg hover:bg-[#0B6231] transition-colors"
      aria-label="Chat dengan PawonLoka via WhatsApp"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  )
}
