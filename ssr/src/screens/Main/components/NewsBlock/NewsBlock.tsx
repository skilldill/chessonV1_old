import { FC } from 'react';
import styles from './NewsBlock.module.css';
import { useAppVersion } from 'hooks/useAppVersion';

export const NewsBlock: FC = () => {
  const appVersion = useAppVersion();
  return (
    <div className={styles.newsBlock}>
      <div className={styles.newsBadge}>
        <h2 className={styles.newsTitle}>ChessOn.ru - новые шахматы</h2>

        <h3 className={styles.newsSubTitle}>Версия {appVersion}</h3>
      </div>

      <div className={styles.content}></div>
    </div>
  );
};
