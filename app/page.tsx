'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SITE_URL } from './shared/_constants/routes';
import HomePageComponent from './ui/page-content/home-page';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'OwlPress',
  applicationCategory: 'UtilitiesApplication',
  operatingSystem: 'Any (Web Browser)',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  description:
    '100% client-side image and PDF toolkit. Compress, convert, merge, and split files locally without server uploads.',
  url: `${SITE_URL}`,
};

<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>

export default function ContainerPage() {
  // const router = useRouter();

  /* useEffect(() => {
    router.replace('/home/');
  }, [router]); */

  return (
    <HomePageComponent></HomePageComponent>
  );
}