import { declareAction } from '@tramvai/core';
import { PlayersApiService } from 'core/api/PlayersApiService';
import { setLoadingProfileEvent, setProfileEvent } from 'core/store';
import { subscribeToNotificationsAction } from './subscribeToNotificationsAction';

const FETCH_CURRENT_PROFILE_ACTION_NAME = 'FETCH_CURRENT_PROFILE_ACTION';

export const fetchCurrentProfileAction = declareAction({
  name: FETCH_CURRENT_PROFILE_ACTION_NAME,
  async fn(withSubscribeNotification = true) {
    this.dispatch(setLoadingProfileEvent({ payload: true }));
    try {
      const { data } = await PlayersApiService.getCurrent();
      this.dispatch(setProfileEvent({ payload: data }));

      if (withSubscribeNotification)
        await this.executeAction(subscribeToNotificationsAction);
    } catch (error) {
      console.error(error);
    } finally {
      this.dispatch(setLoadingProfileEvent({ payload: false }));
    }
  },
  conditions: {
    onlyBrowser: true,
  },
});
