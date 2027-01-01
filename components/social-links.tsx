type SocialIconProps = { className?: string }

function TikTokIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M15 3.5c.4 2 1.9 3.6 4 4.1v3.2a8.2 8.2 0 0 1-4-1.4v6.1a5.5 5.5 0 1 1-5.5-5.5c.5 0 1 .1 1.5.2v3.3a2.3 2.3 0 1 0 .8 1.8V3.5H15Z" />
    </svg>
  )
}

function InstagramIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M14 8h3V4h-3c-3.3 0-6 2.7-6 6v2H8v4h3v8h4v-8h4l1-4h-5v-2c0-1.1.9-2 2-2h-3Z" />
    </svg>
  )
}

function YouTubeIcon({ className }: SocialIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 15.3 5.5 12 5.5s-6 .1-7.9.6A3 3 0 0 0 2 8.2 16 16 0 0 0 1.5 12c0 1.3.1 2.7.5 3.8a3 3 0 0 0 2.1 2.1c1.9.5 4.6.6 7.9.6s6-.1 7.9-.6a3 3 0 0 0 2.1-2.1c.4-1.1.5-2.5.5-3.8s-.1-2.7-.5-3.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  )
}

export const socialLinks = [
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@nairobihifu?is_from_webapp=1&sender_device=pc',
    icon: TikTokIcon,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/nairobihifumedicalservice/',
    icon: InstagramIcon,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/nairobi.hifu',
    icon: FacebookIcon,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@NAIROBIHIFU',
    icon: YouTubeIcon,
  },
]

export default function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-4 ${className}`}>
      <span className="text-sm font-bold uppercase tracking-[0.16em] text-white/72">Follow Us</span>
      <div className="flex items-center gap-2">
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Follow Nairobi HIFU Treatment Centre on ${label}`}
            title={`Nairobi HIFU Treatment Centre on ${label}`}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/8 text-white/82 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--brand-peach)] hover:bg-[var(--brand-peach)] hover:text-[var(--primary-foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-peach)]"
          >
            <Icon className="h-[18px] w-[18px]" aria-hidden />
          </a>
        ))}
      </div>
    </div>
  )
}
