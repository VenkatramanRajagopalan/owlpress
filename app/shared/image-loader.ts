'use client';

import type { ImageLoaderProps } from 'next/image';

export default function myImageLoader({ src, width, quality }: ImageLoaderProps) {
  const baseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || '';
  const cleanSrc = src.startsWith('/') ? src : `/${src}`;
  
  return `${baseUrl}${cleanSrc}?w=${width}&q=${quality || 75}`;
}
