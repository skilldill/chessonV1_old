import { createEvent } from '@tramvai/state';
import { ChatMessageListDto } from 'core/api/ChatsApiService';
import { OfferNewGameDto, PlayerListDto } from 'core/api/PlayersApiService';
import { NOTIFICATIONS_STATE_NAME } from './notificationState';

export const SET_OFFERS_NEW_GAME_EVENT_NAME = `${NOTIFICATIONS_STATE_NAME}/SET_OFFERT_NEW_GAME`;
export const SET_OFFERS_NEW_FRIENDS_EVENT_NAME = `${NOTIFICATIONS_STATE_NAME}/SET_OFFERS_NEW_FRIENDS`;
export const SET_CHATS_MESSAGES_EVENT = `${NOTIFICATIONS_STATE_NAME}/SET_CHATS_MESSAGES`;

export const setOffersNewGameEvent = createEvent<{
  payload: OfferNewGameDto[];
}>(SET_OFFERS_NEW_GAME_EVENT_NAME);
export const setOffersNewFriendsEvent = createEvent<{
  payload: PlayerListDto[];
}>(SET_OFFERS_NEW_FRIENDS_EVENT_NAME);
export const setChatsMessagesEvent = createEvent<{
  payload: ChatMessageListDto[];
}>(SET_CHATS_MESSAGES_EVENT);
