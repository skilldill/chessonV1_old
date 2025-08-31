import { FC } from 'react';
import styles from './WallPapper.module.css';
import { getColorForPlayerWallpapper } from 'shared/components/Avatar/Avatar.utils';

export interface WallPapperProps {
    playerName: string;
}

export const WallPapper: FC<WallPapperProps> = (props) => {
    const { playerName } = props;

    return (
        <div
            className={styles.wallPapper}
            style={{
                backgroundImage: getColorForPlayerWallpapper(playerName),
            }}
        >
            <div className={styles.avatarWrap}></div>
        </div>
    );
};
