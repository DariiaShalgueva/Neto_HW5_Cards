import type { FC, PropsWithChildren } from 'react';
import './Card.css'; 

interface CardProps {
  className?: string;
}

export const Card: FC<PropsWithChildren<CardProps>> = ({
  children,
  className = '',
}) => (
  <div className={`card ${className}`}>
    {children}
  </div>
);