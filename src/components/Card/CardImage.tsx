import type { FC } from 'react';

interface CardImageProps {
  src: string;
  alt?: string;
}

export const CardImage: FC<CardImageProps> = ({ src, alt = 'Card image' }) => (
  <img
    src={src}
    alt={alt}
    className="card-img-top"
    style={{ height: '200px', objectFit: 'cover', width: '100%' }}
  />
);