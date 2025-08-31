import { createReducer } from '@tramvai/state';
import { TimeConfig } from 'core/api/RoomsApiService';
import {
  setSelfRoomEvent,
  setIsRandomRoomEvent,
  setRoomTimeConfigEvent,
} from './commonState.events';
import { COMMON_STATE_NAME } from './commonState';

export type CommonState = {
  isSelfRoom: boolean;
  isRandomRoom: boolean;
  roomTimeConfig: TimeConfig | null;
};

export const COMMON_INITIAL_STATE: CommonState = {
  isSelfRoom: false,
  isRandomRoom: false,
  roomTimeConfig: null,
};

export const commonState = createReducer(
  COMMON_STATE_NAME,
  COMMON_INITIAL_STATE
)
  .on(setSelfRoomEvent, (state, data) => ({
    ...state,
    isSelfRoom: data.payload,
  }))
  .on(setIsRandomRoomEvent, (state, data) => ({
    ...state,
    isRandomRoom: data.payload,
  }))
  .on(setRoomTimeConfigEvent, (state, data) => ({
    ...state,
    roomTimeConfig: data.payload,
  }));
