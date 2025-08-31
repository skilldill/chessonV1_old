import { FC } from 'react';
import styles from './NewsBlock.module.css';
import { getVersion } from 'shared/utils';

export const NewsBlock: FC = () => {
    return (
        <div className={styles.newsBlock}>
            <div className={styles.newsBadge}>
                <h2 className={styles.newsTitle}>
                    Это альфа-версия {getVersion()}
                </h2>

                <h3 className={styles.newsSubTitle}>
                    Не покидай игровое поле во время партии
                </h3>
            </div>

            <div className={styles.content}></div>
        </div>
    );
};
