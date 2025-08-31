import { useProfile } from 'hooks/useProfile';
// import { NotFoundPage } from 'pages';
import { FC, PropsWithChildren } from 'react';

export const SuperuserRequired: FC<PropsWithChildren> = ({ children }) => {
  const { profile } = useProfile();

  if (!profile || !profile.isSuperuser) {
    // return <NotFoundPage />;
    return 'not found';
  }

  return <>{children}</>;
};
