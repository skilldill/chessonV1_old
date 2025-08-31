import { FC } from 'react';
import styles from './MobileInfo.module.css';
import { useAppVersion } from 'hooks/useAppVersion';

export const MobileInfo: FC = () => {
  const appVersion = useAppVersion();
  return (
    <div className={styles.mobileInfo}>
      <p>Это альфа-версия {appVersion}</p>
    </div>
  );
};
