import { useContext } from 'react';
import { ProfileContext } from './Profile.context';

export const useProfile = () => useContext(ProfileContext);
