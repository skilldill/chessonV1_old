import { createEvent } from '@tramvai/state';
import { TimeConfig } from 'core/api/RoomsApiService';
import { COMMON_STATE_NAME } from './commonState';

export const SET_SELF_ROOM_EVENT_NAME = `${COMMON_STATE_NAME}/SET_SELF_ROOM`;
export const SET_RANDOM_ROOM_EVENT_NAME = `${COMMON_STATE_NAME}/SET_RANDOM_ROOM`;
export const SET_ROOM_TIME_CONFIG_EVENT_NAME = `${COMMON_STATE_NAME}/SET_ROOM_TIME_CONFIG`;

export const setSelfRoomEvent = createEvent<{ payload: boolean }>(
  SET_SELF_ROOM_EVENT_NAME
);
export const setIsRandomRoomEvent = createEvent<{ payload: boolean }>(
  SET_RANDOM_ROOM_EVENT_NAME
);
export const setRoomTimeConfigEvent = createEvent<{
  payload: TimeConfig | null;
}>(SET_ROOM_TIME_CONFIG_EVENT_NAME);
