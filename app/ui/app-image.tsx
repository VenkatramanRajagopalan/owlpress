import Image, { ImageProps } from 'next/image';
import { BASE_URL } from '../shared/_constants/routes';

export default function AppImage({ src, ...props }: ImageProps) {
  const resolvedSrc =
    typeof src === 'string' && !src.startsWith('http')
      ? `${BASE_URL}${src.startsWith('/') ? src : `/${src}`}`
      : src;

  return <Image src={resolvedSrc} {...props} />;
}