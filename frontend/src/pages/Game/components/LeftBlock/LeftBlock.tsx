import { FigureColor, Message } from 'models';
import { FC, useMemo, useCallback } from 'react';
import { BlockWithInnerShadow } from 'shared/components';
import styles from './LeftBlock.module.css';
import { Chat, PlayerInfo } from 'core/components';
import cn from 'classnames';
import { getMatchInfoTitle } from 'utils/game.utils';
import { RoomPlayerDto, TimeConfig } from 'core/api';

type LeftBlock = {
    messages: Message[];
    color: FigureColor;
    timeConfig?: TimeConfig;
    roomPlayer?: RoomPlayerDto;
    roomOpponent?: RoomPlayerDto;
    onSendMessage?: (message: string) => void;
};

export const LeftBlock: FC<LeftBlock> = (props) => {
    const {
        messages = [],
        color,
        timeConfig,
        onSendMessage,
        roomPlayer,
        roomOpponent,
    } = props;

    const matchTitle = useMemo(
        () => (timeConfig ? getMatchInfoTitle(timeConfig) : 'Матч'),
        [timeConfig]
    );

    const handleSendMessage = useCallback(
        (message: Message) => {
            onSendMessage?.(message.content);
        },
        [onSendMessage]
    );

    return (
        <div className={cn(['gameSideBlock', styles.leftBlock])}>
            <div className={styles.matchDescription}>
                <p className={styles.matchTitle}>{matchTitle}</p>

                <div className={styles.players}>
                    <div className={styles.playerRow}>
                        <PlayerInfo
                            name={roomOpponent?.nickname || ''}
                            rating={roomOpponent?.rating}
                            country={roomOpponent?.country}
                        />
                        <div className={styles.markBlock}>
                            <div
                                className={cn(styles.colorMark, {
                                    [styles.colorMarkBlack]: color !== 'black',
                                })}
                            />
                        </div>
                    </div>
                    <div className={styles.playerRow}>
                        <PlayerInfo
                            name={roomPlayer?.nickname || ''}
                            rating={roomPlayer?.rating}
                            country={roomPlayer?.country}
                        />
                        <div className={styles.markBlock}>
                            <div
                                className={cn(styles.colorMark, {
                                    [styles.colorMarkBlack]: color === 'black',
                                })}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.chatBlock}>
                <div className={styles.chatBody}>
                    <BlockWithInnerShadow className={styles.chat}>
                        <Chat
                            fullName="Вы"
                            messages={messages}
                            onSendMessage={handleSendMessage}
                        />
                    </BlockWithInnerShadow>
                </div>
            </div>
        </div>
    );
};
