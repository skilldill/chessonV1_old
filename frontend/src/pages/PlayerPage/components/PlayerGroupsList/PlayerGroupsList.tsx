import { FC } from 'react';
import styles from './PlayerGroupsList.module.css';
import cn from 'classnames';

export interface PlayerGroupsListProps {
    groups: any[];
}

export const PlayerGroupsList: FC<PlayerGroupsListProps> = (props) => {
    const { groups } = props;

    return (
        <div className={styles.groupsList}>
            <div className={styles.groupsListHeader}>
                <div className={styles.groupsCount}>
                    <p>
                        Клубы{' '}
                        <span className={styles.count}>{groups.length}</span>
                    </p>
                </div>
            </div>

            <div className={cn([styles.items, 'scrollbar'])}></div>
        </div>
    );
};
