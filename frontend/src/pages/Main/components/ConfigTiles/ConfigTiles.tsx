import { RoomTimeConfig } from 'models/Room.models';
import { FC, useCallback, useState } from 'react';
import styles from './ConfigTiles.module.css';
import { GameType } from 'models/CreateGame.models';
import { getMatchTypeByTime, getMinutesBySeconds } from 'utils/time.utils';

export interface ConfigTilesProps {
    times: Omit<RoomTimeConfig, 'whiteTime' | 'blackTime'>[][];
    onCreateRoom: (time: number, timeAdd: number) => void;
}

export const ConfigTiles: FC<ConfigTilesProps> = (props) => {
    const { times, onCreateRoom } = props;

    const [showModal, setShowModal] = useState(false);
    const [gameType, setGameType] = useState<GameType>('friend');

    const handleCreateRoom = useCallback(
        (time: number, timeAdd: number) => {
            onCreateRoom(time, timeAdd);
        },
        [onCreateRoom]
    );

    const openModal = useCallback((gameType: GameType) => {
        setGameType(gameType);
        setShowModal(true);
    }, []);

    return (
        <div className={styles.configTiles}>
            {times.map((row, j) => (
                <div className={styles.row} key={j}>
                    {row.map((config, i) => (
                        <div
                            className={styles.tile}
                            key={`${j}_${i}`}
                            onClick={() =>
                                handleCreateRoom(config.time, config.timeAdd)
                            }
                        >
                            <p className={styles.time}>
                                {getMinutesBySeconds(config.time)}+
                                {config.timeAdd}
                            </p>

                            <p className={styles.description}>
                                {getMatchTypeByTime(config.time)}
                            </p>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};
