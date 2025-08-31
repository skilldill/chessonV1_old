import { FC } from 'react';
import styles from './PlayerPageControlsSkeleton.module.css';
import { Skeleton } from 'shared/components/Skeleton';

export const PlayerPageControlsSkeleton: FC = () => {
  return (
    <div className={styles.skeletonWrap}>
      <Skeleton
        style={{
          height: '50px',
          width: '100%',
          borderRadius: '32px',
          marginBottom: '8px',
        }}
      />
      <Skeleton
        style={{ height: '50px', width: '100%', borderRadius: '32px' }}
      />
    </div>
  );
};
