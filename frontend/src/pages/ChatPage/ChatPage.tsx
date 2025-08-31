import { FC, useCallback, useEffect, useState } from 'react';
import styles from './ChatPage.module.css';
import { useChats } from 'hooks/useChats';
import { useParams } from 'react-router-dom';
import { useProfile } from 'core/context/Profile/useProfile';
import { Chat } from 'core/components';
import { Message } from 'models';
import { BlockWithInnerShadow, Modal } from 'shared/components';
import { SwordSVG } from 'shared/icons';
import { GameWithFriend } from 'pages/Main/components/GameWithFriend';
import { useRoom } from 'hooks';
import { ChatMessageTypeNames } from 'core/api/ChatsApiService';
import { getMatchTypeByTime, getMinutesBySeconds } from 'utils/time.utils';

export const ChatPage: FC = () => {
    const { profile } = useProfile();
    const { fetchChat, sendMessage, currentChat, currentChatMessages } =
        useChats();
    const { withPlayerId } = useParams<{ withPlayerId: string }>();
    const { createRoom } = useRoom();

    const [showCreateGame, setShowCreateGame] = useState(false);

    useEffect(() => {
        if (!!withPlayerId) fetchChat(withPlayerId);
    }, [profile, withPlayerId]);

    const handleSendMessage = useCallback(
        (message: Message) => {
            if (!profile || !currentChat || !withPlayerId) return;

            sendMessage({
                playerId: profile.id,
                nickname: profile.nickname,
                chatId: currentChat.id,
                content: message.content,
                toPlayerId: withPlayerId,
            });
        },
        [profile, currentChat]
    );

    const handleSendGameOffer = useCallback(
        (time: number, timeAdd: number) => {
            if (!!profile && !!currentChat && !!withPlayerId) {
                createRoom({ time, timeAdd }, undefined, (room) => {
                    sendMessage({
                        playerId: profile.id,
                        nickname: profile.nickname,
                        chatId: currentChat.id,
                        content: `${getMatchTypeByTime(
                            time
                        )} ${getMinutesBySeconds(time)}+${timeAdd}|${room.id}`,
                        toPlayerId: withPlayerId,
                        messageType: ChatMessageTypeNames.gameOffer,
                    });
                });
            }
        },
        [currentChat, profile]
    );

    if (!profile) return <></>;

    return (
        <>
            <div className={styles.chatPage}>
                <BlockWithInnerShadow className={styles.content}>
                    <Chat
                        fullName={profile.nickname}
                        messages={currentChatMessages}
                        onSendMessage={handleSendMessage}
                        hideQuicks
                        inputRightControl={
                            <div className={styles.buttonOfferGame}>
                                <SwordSVG
                                    color="var(--color-grey-500)"
                                    onClick={() => setShowCreateGame(true)}
                                />
                            </div>
                        }
                    />
                </BlockWithInnerShadow>
            </div>

            <Modal
                show={showCreateGame}
                onClose={() => {
                    setShowCreateGame(false);
                }}
            >
                <GameWithFriend onCreate={handleSendGameOffer} />
            </Modal>
        </>
    );
};
