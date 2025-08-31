import { FC, PropsWithChildren, useCallback, useEffect, useState } from 'react';
import { ProfileContext } from './Profile.context';
import {
    CurrentPlayerDto,
    PlayerListDto,
    PlayersApiService,
} from 'core/api/PlayersApiService';
import { useLoading } from 'hooks';
import { useNavigate } from 'react-router-dom';
import { AuthApiService, CreatePlayerDto, LoginDto } from 'core/api';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { StorageService } from 'core/services';
import { useNotifications } from '../Notifications/useNotifications';

export const ProfileProvider: FC<PropsWithChildren> = ({ children }) => {
    const { startLoad, stopLoad, loading } = useLoading();
    const navigateTo = useNavigate();
    const { initNotifyClient, offersNewFriends } = useNotifications();

    const [profile, setProfile] = useState<CurrentPlayerDto>();
    const [friendsForApproves, setFriendsForApproves] = useState<
        PlayerListDto[]
    >([]);

    const fetchCurrent = useCallback(async () => {
        startLoad();

        try {
            const { data } = await PlayersApiService.getCurrent();
            setProfile(data);
            initNotifyClient(data.nickname);
        } catch (error) {
            console.error(error);
        } finally {
            stopLoad();
        }
    }, []);

    const login = useCallback(
        async (
            loginData: LoginDto,
            onError?: (errorMessage: string) => void
        ) => {
            startLoad();

            try {
                // Получили токен
                const { data } = await AuthApiService.login(loginData);
                StorageService.saveAccessToken(data.accessToken);
                fetchCurrent();
                navigateTo(ROUTE_NAMES.base);
            } catch (error) {
                console.error((error as any).response.data.error);
                onError?.((error as any).response.data.error);
            } finally {
                stopLoad();
            }
        },
        []
    );

    const registration = useCallback(
        async (
            registrationData: CreatePlayerDto & { inviteId: string },
            onError: (errorMessage: string) => void
        ) => {
            startLoad();

            try {
                // Получили токен
                const { data } = await AuthApiService.registration(
                    registrationData
                );
                StorageService.saveAccessToken(data.accessToken);
                fetchCurrent();
                navigateTo(ROUTE_NAMES.base);
            } catch (error) {
                console.error(error);

                const errorData = (error as any).response.data.error;
                const fullErrorMessage =
                    errorData.email + '\n' + errorData.nickname;

                onError?.(fullErrorMessage);
            } finally {
                stopLoad();
            }
        },
        []
    );

    const logout = useCallback(async () => {
        try {
            await AuthApiService.logout();
            StorageService.removeAccessToken();
            setProfile(undefined);
            navigateTo(ROUTE_NAMES.base);
            window.location.reload();
        } catch (error) {
            console.error(error);
        }
    }, []);

    const checkExistEmail = useCallback(async (email: string) => {
        try {
            const { data } = await PlayersApiService.checkExistEmail(email);
            return data;
        } catch (error) {
            console.error(error);
            return Promise.resolve(false);
        }
    }, []);

    /**
     * Проверяет валидность токена для восстановления пароля
     */
    const checkExistRecoveryPasswordToken = useCallback(
        async (recoveryToken: string) => {
            try {
                return (
                    await AuthApiService.checkExistRecoveryPasswordToken(
                        recoveryToken
                    )
                ).data;
            } catch (error) {
                console.error(error);
                return Promise.resolve(false);
            }
        },
        []
    );

    /**
     * Создает ссылку для восстановления пароля
     * которая будет отправлена на эл.почту
     */
    const createRefForRecoveryPassword = useCallback(
        async (email: string, onSuccess: () => void) => {
            try {
                await AuthApiService.createRecoveryPasswordToken(email);
                onSuccess();
            } catch (error) {
                console.error(error);
            }
        },
        []
    );

    const recoveryPassword = useCallback(
        async (
            token: string,
            password: string,
            onError: (errorMessage: string) => void
        ) => {
            try {
                await AuthApiService.recoveryPassword({ token, password });
                navigateTo(
                    ROUTE_NAMES.authorization.replace(':formName', 'login')
                );
            } catch (error) {
                console.error(error);
                const errorData = (error as any).response.data.error;
                onError(errorData.cause);
            }
        },
        []
    );

    const fetchFriendsListForApproves = async () => {
        try {
            const { data } =
                await PlayersApiService.getFriendsListForApproves();
            setFriendsForApproves(data);
        } catch (error) {
            console.error(error);
        }
    };

    const updateProfile = useCallback(
        async (data: any, onSuccess: () => void) => {
            try {
                await PlayersApiService.updateCurrent(data);
                await fetchCurrent();
                onSuccess();
            } catch (error) {
                console.error(error);
            }
        },
        []
    );

    useEffect(() => {
        fetchCurrent();
        fetchFriendsListForApproves();
    }, []);

    useEffect(() => {
        setFriendsForApproves((prevApprovesFriends) => {
            const resultApproves: PlayerListDto[] = [];

            offersNewFriends.forEach((offerToFriends) => {
                const foundOffer = prevApprovesFriends.find(
                    (approve) => approve.nickname === offerToFriends.nickname
                );
                if (!foundOffer) {
                    resultApproves.push(offerToFriends);
                }
            });

            return [...prevApprovesFriends, ...resultApproves];
        });

        fetchFriendsListForApproves();
    }, [offersNewFriends]);

    const values = {
        profile,
        loading,
        login,
        registration,
        fetchCurrent,
        logout,
        checkExistEmail,
        friendsForApproves,
        recoveryPassword,
        checkExistRecoveryPasswordToken,
        createRefForRecoveryPassword,
        fetchFriendsListForApproves,
        updateProfile,
    };

    return (
        <ProfileContext.Provider value={values}>
            {children}
        </ProfileContext.Provider>
    );
};
