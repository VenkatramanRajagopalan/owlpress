import Image, { ImageProps } from 'next/image';

const BASE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || '';

export default function AppImage({ src, ...props }: ImageProps) {
  const resolvedSrc =
    typeof src === 'string' && !src.startsWith('http')
      ? `${BASE_URL}${src.startsWith('/') ? src : `/${src}`}`
      : src;

  return <Image src={resolvedSrc} {...props} />;
}