import { FC } from 'react';
import styles from './BlackHole.module.css';

export const BlackHole: FC = () => {
    return (
        <div className={styles.blackHoleContainer}>
            <div className={styles.crown}>
                <div className={styles.innerCrown}>
                    <div className={styles.hole}></div>
                </div>
            </div>
        </div>
    );
};
