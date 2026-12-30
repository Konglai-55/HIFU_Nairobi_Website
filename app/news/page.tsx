import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import FacilitiesNewsSection from '@/components/facilities-news-section'
import SiteFooter from '@/components/site-footer'
import PageIntro from '@/components/page-intro'

export const metadata: Metadata = {
  alternates: { canonical: '/news' },
  title: 'News & Insights',
  description:
    'Read Nairobi HIFU Treatment Centre updates, women’s health education, patient guidance and medical innovation stories.',
}

export default function NewsPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageIntro
          eyebrow="News & Insights"
          title="Knowledge that helps you feel informed and in control."
          description="Thoughtful women’s health reporting, clinical updates and stories about non-invasive treatment options."
          note="Understanding your options can make the next step feel lighter."
          primaryLabel="Ask us a question"
        />
        <FacilitiesNewsSection />
      </main>
      <SiteFooter />
    </>
  )
}
