import type { FC, PropsWithChildren } from 'react';

export const CardHeader: FC<PropsWithChildren> = ({ children }) => (
  <div className="card-header">
    {children}
  </div>
);