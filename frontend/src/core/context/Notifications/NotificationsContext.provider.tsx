import { FC, PropsWithChildren, useState } from 'react';
import { NotificationsContext } from './NotificationsContext';
import { MessageEventNames } from 'core/api';
import { ChatMessageListDto } from 'core/api/ChatsApiService';
import {
    OfferNewGameDto,
    PlayerListDto,
    PlayersApiService,
} from 'core/api/PlayersApiService';

export const NotificationsContextProvider: FC<PropsWithChildren<{}>> = ({
    children,
}) => {
    const [offersNewGame, setOffersNewGame] = useState<OfferNewGameDto[]>([]);
    const [offersNewFriends, setOffersNewFriends] = useState<PlayerListDto[]>(
        []
    );
    const [chatsMessages, setChatsMessages] = useState<ChatMessageListDto[]>(
        []
    );

    const handleNofiticationMessage = (message: MessageEvent<any>) => {
        const { event, body } = JSON.parse(message.data);

        switch (event) {
            case MessageEventNames.newOfferGame:
                setOffersNewGame((prevOffers) => [...prevOffers, body]);
                break;
            case MessageEventNames.inviteToFriends:
                setOffersNewFriends((prevOffersFriends) => [
                    ...prevOffersFriends,
                    body,
                ]);
                break;
            case MessageEventNames.newChatMessage:
                setChatsMessages((prevMessages) => [...prevMessages, body]);
                break;
            default:
                break;
        }
    };

    const initNotifyClient = (nickname: string) => {
        const notifySse = PlayersApiService.subscribeToNotification(nickname);
        notifySse.addEventListener('message', handleNofiticationMessage);
    };

    const clearOffersNewGame = () => setOffersNewGame([]);
    const clearOffersNewFriends = () => setOffersNewFriends([]);
    const clearNotificationsMessages = () => setChatsMessages([]);

    const contextValue = {
        initNotifyClient,
        offersNewGame,
        offersNewFriends,
        chatsMessages,
        clearOffersNewGame,
        clearOffersNewFriends,
        clearNotificationsMessages,
    };

    return (
        <NotificationsContext.Provider value={contextValue}>
            {children}
        </NotificationsContext.Provider>
    );
};
