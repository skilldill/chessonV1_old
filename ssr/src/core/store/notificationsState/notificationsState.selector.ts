import { NOTIFICATIONS_STATE_NAME } from './notificationState';
import { NotificationsState } from './notificationsState.reducer';

export const notificationsStateSelector: (state: any) => NotificationsState = (
  state
) => state[NOTIFICATIONS_STATE_NAME];
