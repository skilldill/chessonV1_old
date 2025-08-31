import { FC } from 'react';
import styles from './MobileInfo.module.css';
import { getVersion } from 'shared/utils';

export const MobileInfo: FC = () => {
    return (
        <div className={styles.mobileInfo}>
            <p>Это альфа-версия {getVersion()}</p>
        </div>
    );
};
