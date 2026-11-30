import type { Metadata } from 'next';
import { HeroSection } from '@/components/homepage/HeroSection';
import { ValuePropositions } from '@/components/homepage/ValuePropositions';
import { FeaturedProducts } from '@/components/homepage/FeaturedProducts';
import { WhoWeServe } from '@/components/homepage/WhoWeServe';
import { WhyChoose } from '@/components/homepage/WhyChoose';
import { AboutSection } from '@/components/homepage/AboutSection';
import { HowOrderingWorks } from '@/components/homepage/HowOrderingWorks';
import { Testimonials } from '@/components/homepage/Testimonials';
import { NewsInsights } from '@/components/homepage/NewsInsights';
import { FinalCta } from '@/components/homepage/FinalCta';
import { JsonLd } from '@/components/ui/JsonLd';
import { pageMetadata, websiteJsonLd } from '@/lib/seo';

const title = 'Wholesale African Food Supplier in Canada | Lamza Foods';

export const metadata: Metadata = {
  ...pageMetadata({
    title,
    description:
      'Lamza Foods supplies African foods, including dried fish from Malawi, cassava flour and baobab powder, to grocers, distributors and restaurants in Canada.',
    path: '/',
  }),
  title: { absolute: title },
};

/**
 * Homepage order from the content brief (30 Nov 2026): sections 1–4 answer "Is this for me?",
 * 5–7 "Can I trust them?", 8 serves search and returning visitors, 9 catches the rest.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ValuePropositions />
      <FeaturedProducts />
      <WhoWeServe />
      <WhyChoose />
      <AboutSection />
      <Testimonials />
      <HowOrderingWorks />
      <NewsInsights />
      <FinalCta />
      <JsonLd data={websiteJsonLd()} />
    </>
  );
}
