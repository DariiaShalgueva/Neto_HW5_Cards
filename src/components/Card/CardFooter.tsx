import type { FC, PropsWithChildren } from 'react';

export const CardFooter: FC<PropsWithChildren> = ({ children }) => (
  <div className="card-footer">
    {children}
  </div>
);