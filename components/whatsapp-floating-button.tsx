'use client'

import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { WHATSAPP_URL } from '@/lib/contact'

export default function WhatsAppFloatingButton() {
  const pathname = usePathname()

  if (pathname.startsWith('/admin')) return null

  return (
    <div className="whatsapp-fab-enter fixed bottom-5 right-5 z-[60] md:bottom-7 md:right-7">
      <div className="whatsapp-fab-float relative">
        <span className="whatsapp-fab-ring whatsapp-fab-ring-one" aria-hidden />
        <span className="whatsapp-fab-ring whatsapp-fab-ring-two" aria-hidden />

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with Nairobi HIFU Treatment Centre on WhatsApp"
          className="whatsapp-fab group relative isolate inline-flex min-h-14 items-center gap-3 overflow-hidden rounded-full border border-white/35 bg-[linear-gradient(135deg,#2cdd71_0%,#19b95a_56%,#109447_100%)] p-2 text-white shadow-[0_14px_36px_rgba(14,105,53,0.32),inset_0_1px_0_rgba(255,255,255,0.28)] transition-[transform,box-shadow,filter] duration-300 ease-out hover:-translate-y-1 hover:scale-[1.025] hover:brightness-[1.04] hover:shadow-[0_20px_48px_rgba(14,105,53,0.42),inset_0_1px_0_rgba(255,255,255,0.35)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:min-h-16 sm:gap-3.5 sm:py-2.5 sm:pl-2.5 sm:pr-4"
        >
          <span className="whatsapp-fab-sheen pointer-events-none absolute -inset-y-8 -left-1/2 w-1/3 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.42),transparent)]" aria-hidden />

          <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/25 bg-white/16 shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-sm sm:h-11 sm:w-11" aria-hidden>
            <MessageCircle className="whatsapp-fab-icon h-5 w-5 fill-current sm:h-[22px] sm:w-[22px]" />
            <span className="whatsapp-fab-status absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-[#1bb75a] bg-white" />
          </span>

          <span className="relative hidden text-left sm:block">
            <span className="block text-[15px] font-extrabold leading-tight tracking-[-0.01em]">WhatsApp</span>
            <span className="mt-0.5 block whitespace-nowrap text-[10px] font-semibold leading-tight text-white/78">
              Chat with our care team
            </span>
          </span>

          <ArrowUpRight className="relative hidden h-4 w-4 shrink-0 text-white/75 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white sm:block" aria-hidden />
        </a>
      </div>
    </div>
  )
}
