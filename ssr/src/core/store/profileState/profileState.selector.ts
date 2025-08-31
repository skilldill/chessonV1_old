import { PROFILE_STATE_NAME } from './profileState';
import { ProfileState } from './profileState.reducer';

export const profileStateSelector: (state: any) => ProfileState = (state) =>
  state[PROFILE_STATE_NAME];
