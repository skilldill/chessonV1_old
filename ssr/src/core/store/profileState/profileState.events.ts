import { createEvent } from '@tramvai/state';
import { CurrentPlayerDto, PlayerListDto } from 'core/api/PlayersApiService';
import { PROFILE_STATE_NAME } from './profileState';

export const SET_PROFILE_EVENT_NAME = `${PROFILE_STATE_NAME}/SET_PROFILE_EVENT`;
export const SET_FRIENDS_FOR_APPROVE_EVENT_NAME = `${PROFILE_STATE_NAME}/SET_FRIENDS_FOR_APPROVE`;
export const SET_LOADING_PROFILE_EVENT_NAME = `${PROFILE_STATE_NAME}/SET_LOADING_PROFILE`;

export const setProfileEvent = createEvent<{
  payload: CurrentPlayerDto | null;
}>(SET_PROFILE_EVENT_NAME);
export const setFriendsForApproveEvent = createEvent<{
  payload: PlayerListDto[];
}>(SET_FRIENDS_FOR_APPROVE_EVENT_NAME);
export const setLoadingProfileEvent = createEvent<{ payload: boolean }>(
  SET_LOADING_PROFILE_EVENT_NAME
);
