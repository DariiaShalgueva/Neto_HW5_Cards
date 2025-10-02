import type { FC, PropsWithChildren } from 'react';

export const CardBody: FC<PropsWithChildren> = ({ children }) => (
  <div className="card-body">
    {children}
  </div>
);