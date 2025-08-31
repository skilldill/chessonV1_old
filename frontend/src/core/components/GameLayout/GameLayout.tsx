import { FC, ReactNode } from 'react';
import styles from './GameLayout.module.css';

interface GameLayoutProps {
    left: ReactNode;
    center: ReactNode;
    right: ReactNode;
}

export const GameLayout: FC<GameLayoutProps> = (props) => {
    const { left, center, right } = props;

    return (
        <div className={styles.gameLayout}>
            <div className={styles.left}>{left}</div>

            <div className={styles.center}>{center}</div>

            <div className={styles.right}>{right}</div>
        </div>
    );
};
