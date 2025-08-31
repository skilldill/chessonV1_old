import { COMMON_STATE_NAME } from './commonState';
import { CommonState } from './commonState.reducer';

export const commonStateSelector: (state: any) => CommonState = (state) =>
  state[COMMON_STATE_NAME];
