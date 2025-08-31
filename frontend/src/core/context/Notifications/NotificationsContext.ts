import { ChatMessageListDto } from 'core/api/ChatsApiService';
import { OfferNewGameDto, PlayerListDto } from 'core/api/PlayersApiService';
import { createContext } from 'react';

export interface NotificationsContextModel {
    offersNewGame: OfferNewGameDto[];
    offersNewFriends: PlayerListDto[];
    chatsMessages: ChatMessageListDto[];
    initNotifyClient: (nickname: string) => void;
    clearOffersNewGame: () => void;
    clearOffersNewFriends: () => void;
    clearNotificationsMessages: () => void;
}

export const NotificationsContext = createContext<NotificationsContextModel>({
    offersNewGame: [],
    offersNewFriends: [],
    chatsMessages: [],
    initNotifyClient: () => {},
    clearOffersNewGame: () => {},
    clearOffersNewFriends: () => {},
    clearNotificationsMessages: () => {},
});
