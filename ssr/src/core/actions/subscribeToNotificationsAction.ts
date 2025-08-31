import { declareAction } from '@tramvai/core';
import { MessageEventNames } from 'core/api';
import { PlayersApiService } from 'core/api/PlayersApiService';
import { profileState } from 'core/store';
import {
  setChatsMessagesEvent,
  setOffersNewFriendsEvent,
  setOffersNewGameEvent,
} from 'core/store/notificationsState/notificationsState.events';
import { notificationsState } from 'core/store/notificationsState/notificationsState.reducer';

export const SUBSCRIBE_TO_NOTIFICATIONS_ACTION_NAME =
  'SUBSCRIBE_TO_NOTIFICATIONS_ACTION';

export const subscribeToNotificationsAction = declareAction({
  name: SUBSCRIBE_TO_NOTIFICATIONS_ACTION_NAME,
  async fn() {
    console.log('SUBSCRIBE');
    const { offersNewGame, offersNewFriends, chatsMessages } =
      this.getState(notificationsState);
    const { profile } = this.getState(profileState);

    const handleNofiticationMessage = (message: MessageEvent<any>) => {
      const { event, body } = JSON.parse(message.data);

      switch (event) {
        case MessageEventNames.newOfferGame:
          this.dispatch(
            setOffersNewGameEvent({ payload: [...offersNewGame, body] })
          );
          break;
        case MessageEventNames.inviteToFriends:
          this.dispatch(
            setOffersNewFriendsEvent({ payload: [...offersNewFriends, body] })
          );
          break;
        case MessageEventNames.newChatMessage:
          this.dispatch(
            setChatsMessagesEvent({ payload: [...chatsMessages, body] })
          );
          break;
        default:
          break;
      }
    };

    if (!!profile && !!profile.nickname) {
      console.log(profile);
      const notifySse = PlayersApiService.subscribeToNotification(
        profile.nickname
      );
      notifySse.addEventListener('message', handleNofiticationMessage);
    }
  },
  conditions: {
    onlyBrowser: true,
  },
});
