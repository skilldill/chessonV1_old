import { useEvents, useSelector } from '@tramvai/state';
import { TimeConfig } from 'core/api';
import {
  COMMON_STATE_NAME,
  commonStateSelector,
  setIsRandomRoomEvent,
  setRoomTimeConfigEvent,
  setSelfRoomEvent,
} from 'core/store';
import { useEffect } from 'react';

export const useGlobalCommonStore = () => {
  const state = useSelector(COMMON_STATE_NAME, commonStateSelector);

  const { isRandomRoom, isSelfRoom, roomTimeConfig } = state;

  const callRoomTimeConfigEvent = useEvents(setRoomTimeConfigEvent);
  const callIsRandomGameEvent = useEvents(setIsRandomRoomEvent);
  const callIsSelfRoomEvent = useEvents(setSelfRoomEvent);

  const setRoomTimeConfig = (timeConfig: TimeConfig | null) => {
    callRoomTimeConfigEvent({ payload: timeConfig });
  };

  const setIsRandomRoom = (isRandomRoom: boolean) => {
    callIsRandomGameEvent({ payload: isRandomRoom });
  };

  const setSelfGame = (isSelfGame: boolean) => {
    callIsSelfRoomEvent({ payload: isSelfGame });
  };

  return {
    isSelfRoom,
    isRandomRoom,
    roomTimeConfig,

    setRoomTimeConfig,
    setIsRandomRoom,
    setSelfGame,
  };
};
