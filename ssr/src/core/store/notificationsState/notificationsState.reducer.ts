import { createReducer } from '@tramvai/state';
import { ChatMessageListDto } from 'core/api/ChatsApiService';
import { OfferNewGameDto, PlayerListDto } from 'core/api/PlayersApiService';
import {
  setChatsMessagesEvent,
  setOffersNewFriendsEvent,
  setOffersNewGameEvent,
} from './notificationsState.events';
import { NOTIFICATIONS_STATE_NAME } from './notificationState';

export type NotificationsState = {
  offersNewGame: OfferNewGameDto[];
  offersNewFriends: PlayerListDto[];
  chatsMessages: ChatMessageListDto[];
};

const NOTIFICATIONS_INITIAL_STATE: NotificationsState = {
  offersNewGame: [],
  offersNewFriends: [],
  chatsMessages: [],
};

export const notificationsState = createReducer(
  NOTIFICATIONS_STATE_NAME,
  NOTIFICATIONS_INITIAL_STATE
)
  .on(setOffersNewGameEvent, (state, data) => ({
    ...state,
    offersNewGame: data.payload,
  }))
  .on(setOffersNewFriendsEvent, (state, data) => ({
    ...state,
    offersNewFriends: data.payload,
  }))
  .on(setChatsMessagesEvent, (state, data) => ({
    ...state,
    chatsMessages: data.payload,
  }));
