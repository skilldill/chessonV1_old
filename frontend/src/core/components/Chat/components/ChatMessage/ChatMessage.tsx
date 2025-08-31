import { Message, MessageSide } from 'models/Chat.models';
import { FC, useCallback } from 'react';
import styles from './ChatMessage.module.css';
import cn from 'classnames';
import { Avatar } from 'shared/components';
import { useNavigate } from 'react-router-dom';
import { ROUTE_NAMES } from 'constants/urls.consts';

interface ChatMessageProps {
    data: Message;
    side: MessageSide;
    hideAvatar?: boolean;
}

export const ChatMessage: FC<ChatMessageProps> = (props) => {
    const { data, side, hideAvatar } = props;

    const navigateTo = useNavigate();

    const handleAcceptGameOffer = useCallback((roomId: string) => {
        navigateTo(ROUTE_NAMES.room.replace(':roomId', roomId));
    }, []);

    if (data.isSystem) {
        return <p className={styles.systemMessage}>{data.content}</p>;
    }

    if (hideAvatar) {
        return (
            <div className={cn([styles.message, styles[side]])}>
                <div className={styles.messageRow}>
                    {/* Путой див необходимый для верстки */}
                    <div />

                    <div className={styles.bodyBlock}>
                        <div className={styles.messageBody}>
                            {!!data.roomId ? (
                                <a
                                    onClick={() =>
                                        handleAcceptGameOffer(data.roomId!)
                                    }
                                    className={cn([
                                        'link',
                                        styles.gameOfferLink,
                                    ])}
                                >
                                    Принять вызов | {data.content}
                                </a>
                            ) : (
                                data.content
                            )}
                        </div>
                    </div>

                    {/* Путой див необходимый для верстки */}
                    <div />
                </div>
            </div>
        );
    }

    return (
        <div className={cn([styles.message, styles[side]])}>
            <div className={styles.messageContent}>
                {side === 'left' ? (
                    <Avatar fullName={data.sender?.fullName!} />
                ) : (
                    <div />
                )}

                <div>
                    <div className={styles.messageSender}>
                        {data.sender?.fullName!}
                    </div>

                    <div className={styles.bodyBlock}>
                        <div className={styles.messageBody}>
                            {!!data.roomId ? (
                                <a
                                    onClick={() =>
                                        handleAcceptGameOffer(data.roomId!)
                                    }
                                    className={cn([
                                        'link',
                                        styles.gameOfferLink,
                                    ])}
                                >
                                    Принять вызов | {data.content}
                                </a>
                            ) : (
                                data.content
                            )}
                        </div>
                    </div>
                </div>

                {side === 'right' ? (
                    <Avatar fullName={data.sender?.fullName!} />
                ) : (
                    <div />
                )}
            </div>
        </div>
    );
};
