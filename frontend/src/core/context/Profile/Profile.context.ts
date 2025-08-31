import { CreatePlayerDto, LoginDto } from 'core/api';
import { ChatMessageListDto } from 'core/api/ChatsApiService';
import {
    CurrentPlayerDto,
    OfferNewGameDto,
    PlayerListDto,
} from 'core/api/PlayersApiService';
import { createContext } from 'react';

export type ProfileContextModel = {
    profile?: CurrentPlayerDto;
    friendsForApproves: PlayerListDto[];
    loading: boolean;
    login: (data: LoginDto, onError: (errorMessage: string) => void) => void;
    registration: (
        data: CreatePlayerDto & { inviteId: string },
        onError: (errorMessage: string) => void
    ) => void;
    logout: () => void;
    fetchCurrent: () => void;
    checkExistEmail: (email: string) => Promise<boolean>;
    recoveryPassword: (
        token: string,
        password: string,
        onError: (errorMessage: string) => void
    ) => void;
    checkExistRecoveryPasswordToken: (token: string) => Promise<boolean>;
    createRefForRecoveryPassword: (
        email: string,
        onSuccess: () => void
    ) => void;
    updateProfile: (data: any, onSuccess: () => void) => void;
    fetchFriendsListForApproves: () => void;
};

export const ProfileContext = createContext<ProfileContextModel>({
    profile: undefined,
    friendsForApproves: [],
    loading: false,
    login: () => {},
    registration: () => {},
    logout: () => {},
    fetchCurrent: () => {},
    checkExistEmail: () => Promise.resolve(false),
    recoveryPassword: () => {},
    checkExistRecoveryPasswordToken: () => Promise.resolve(true),
    createRefForRecoveryPassword: () => {},
    fetchFriendsListForApproves: () => {},
    updateProfile: () => {},
});
