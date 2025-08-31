import { createReducer } from '@tramvai/state';
import { CurrentPlayerDto, PlayerListDto } from 'core/api/PlayersApiService';
import {
  setFriendsForApproveEvent,
  setLoadingProfileEvent,
  setProfileEvent,
} from './profileState.events';
import { PROFILE_STATE_NAME } from './profileState';

export type ProfileState = {
  profile: CurrentPlayerDto | null;
  friendsForApprovers: PlayerListDto[];
  loading: boolean;
};

const PROFILE_INITIAL_STATE: ProfileState = {
  profile: null,
  friendsForApprovers: [],
  loading: false,
};

export const profileState = createReducer(
  PROFILE_STATE_NAME,
  PROFILE_INITIAL_STATE
)
  .on(setProfileEvent, (state, data) => ({
    ...state,
    profile: data.payload,
  }))
  .on(setFriendsForApproveEvent, (state, data) => ({
    ...state,
    friendsForApprovers: data.payload,
  }))
  .on(setLoadingProfileEvent, (state, data) => ({
    ...state,
    loading: data.payload,
  }));
