import { FC } from 'react';
import styles from './PlayerInfoSkeleton.module.css';
import { Skeleton } from '../Skeleton';

export const PlayerInfoSkeleton: FC = () => {
    return (
        <div className={styles.playerInfoSkeleton}>
            <Skeleton style={{ width: 40, height: 40, borderRadius: 40 }} />

            <div>
                <Skeleton
                    style={{
                        width: 150,
                        height: 18,
                        borderRadius: 4,
                        marginBottom: 4,
                    }}
                />
                <Skeleton style={{ width: 50, height: 16, borderRadius: 4 }} />
            </div>
        </div>
    );
};
