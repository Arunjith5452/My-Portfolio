import { About } from 'components/About/About';

import { getPageContent } from 'utils/serverUtils';

import { ResumeData } from '@/types';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Full stack developer based in Kasaragod, Kerala, India. Experienced in building scalable web applications using React, Next.js, Node.js, and modern web architecture.',
  alternates: { canonical: '/about' },
};

export default async function AboutPage() {
  const pageData: ResumeData = await getPageContent();
  const { global, about, footer } = pageData;

  return (
    <About
      about={about}
      openToWork={global.openToWork}
      name={footer.name}
      location={global.location}
    />
  );
}
