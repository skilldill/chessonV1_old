import { useEvents, useSelector } from '@tramvai/state';
import { NOTIFICATIONS_STATE_NAME } from 'core/store/notificationsState';
import {
  setChatsMessagesEvent,
  setOffersNewFriendsEvent,
  setOffersNewGameEvent,
} from 'core/store/notificationsState/notificationsState.events';
import { notificationsStateSelector } from 'core/store/notificationsState/notificationsState.selector';

export const useNotifications = () => {
  const { offersNewGame, offersNewFriends, chatsMessages } = useSelector(
    NOTIFICATIONS_STATE_NAME,
    notificationsStateSelector
  );

  const callSetOffersNewGame = useEvents(setOffersNewGameEvent);
  const callSetOffersNewFriends = useEvents(setOffersNewFriendsEvent);
  const callSetChatsMessages = useEvents(setChatsMessagesEvent);

  const clearOffersNewGame = () => callSetOffersNewGame({ payload: [] });
  const clearOffersNewFriends = () => callSetOffersNewFriends({ payload: [] });
  const clearNotificationsMessages = () =>
    callSetChatsMessages({ payload: [] });

  return {
    offersNewGame,
    offersNewFriends,
    chatsMessages,

    clearOffersNewGame,
    clearOffersNewFriends,
    clearNotificationsMessages,
  };
};
