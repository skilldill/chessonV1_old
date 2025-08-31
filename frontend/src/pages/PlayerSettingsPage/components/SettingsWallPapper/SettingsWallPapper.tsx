import { FC } from 'react';
import styles from './SettingsWallPapper.module.css';
import { getColorForPlayerWallpapper } from 'shared/components/Avatar/Avatar.utils';

export interface SettingsWallPapperProps {
    playerName: string;
}

export const SettingsWallPapper: FC<SettingsWallPapperProps> = (props) => {
    const { playerName } = props;

    return (
        <div
            className={styles.wallPapper}
            style={{
                backgroundImage: getColorForPlayerWallpapper(playerName),
            }}
        >
            {/* <div className={styles.avatarWrap}></div> */}
        </div>
    );
};
