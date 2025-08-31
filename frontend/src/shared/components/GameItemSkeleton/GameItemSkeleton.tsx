import { FC } from 'react';
import styles from './GameItemSkeleton.module.css';
import { Skeleton } from '../Skeleton';

export const GameItemSkeleton: FC = () => {
    return (
        <div className={styles.gameItemSkeleton}>
            <div>
                <Skeleton
                    style={{
                        width: 100,
                        height: 18,
                        borderRadius: 4,
                        marginBottom: 4,
                    }}
                />
                <Skeleton
                    style={{
                        width: 70,
                        height: 14,
                        borderRadius: 2,
                        marginBottom: 4,
                    }}
                />
                <Skeleton style={{ width: 70, height: 14, borderRadius: 2 }} />
            </div>

            <div className={styles.avatarsSkeleton}>
                <div className={styles.translatedAvatar}>
                    <Skeleton
                        style={{ width: 32, height: 32, borderRadius: 32 }}
                    />
                </div>
                <Skeleton style={{ width: 32, height: 32, borderRadius: 32 }} />
            </div>
        </div>
    );
};
