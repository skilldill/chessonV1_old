import { useNavigate } from '@tramvai/module-router';
import { useLoading } from './useLoading';
import { useActions, useEvents, useSelector } from '@tramvai/state';
import { profileStateSelector } from 'core/store/profileState/profileState.selector';
import {
  setFriendsForApproveEvent,
  setLoadingProfileEvent,
  setProfileEvent,
} from 'core/store/profileState/profileState.events';
import {
  CurrentPlayerDto,
  PlayerListDto,
  PlayersApiService,
} from 'core/api/PlayersApiService';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { LoginDto, AuthApiService, CreatePlayerDto } from 'core/api';
import { StorageService } from 'core/services';
import { useCallback, useEffect } from 'react';
import { useNotifications } from './useNotifications';
import { fetchCurrentProfileAction } from 'core/actions/fetchCurrentProfileAction';
import { PROFILE_STATE_NAME } from 'core/store';

export const useProfile = () => {
  const navigateTo = useNavigate();
  const { profile, friendsForApprovers, loading } = useSelector(
    PROFILE_STATE_NAME,
    profileStateSelector
  );
  const { offersNewFriends } = useNotifications();

  const callSetProfileEvent = useEvents(setProfileEvent);
  const callSetFriendsForApprovesEvent = useEvents(setFriendsForApproveEvent);
  const callSetLoadingProfileEvent = useEvents(setLoadingProfileEvent);

  const fetchCurrent = useActions(fetchCurrentProfileAction);

  const setProfile = (data: CurrentPlayerDto | null) => {
    callSetProfileEvent({ payload: data });
  };

  const setFriendsForApproves = (data: PlayerListDto[]) => {
    callSetFriendsForApprovesEvent({ payload: data });
  };

  const startLoad = () => callSetLoadingProfileEvent({ payload: true });
  const stopLoad = () => callSetLoadingProfileEvent({ payload: false });

  const login = useCallback(
    async (loginData: LoginDto, onError?: (errorMessage: string) => void) => {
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
      registrationData: CreatePlayerDto,
      onError: (errorMessage: string) => void
    ) => {
      startLoad();

      try {
        // Получили токен
        const { data } = await AuthApiService.registration(registrationData);
        StorageService.saveAccessToken(data.accessToken);
        fetchCurrent();
        navigateTo(ROUTE_NAMES.base);
      } catch (error) {
        console.error(error);

        const errorData = (error as any).response.data.error;
        const fullErrorMessage = errorData.email + '\n' + errorData.nickname;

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
      setProfile(null);
      navigateTo(ROUTE_NAMES.base);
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
          await AuthApiService.checkExistRecoveryPasswordToken(recoveryToken)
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
        navigateTo(ROUTE_NAMES.authorization.replace(':formName', 'login'));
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
      const { data } = await PlayersApiService.getFriendsListForApproves();
      setFriendsForApproves(data);
    } catch (error) {
      console.error(error);
    }
  };

  const updateProfile = useCallback(
    async (data: any, onSuccess: () => void) => {
      try {
        await PlayersApiService.updateCurrent(data);
        await fetchCurrent(false);
        onSuccess();
      } catch (error) {
        console.error(error);
      }
    },
    []
  );

  useEffect(() => {
    fetchFriendsListForApproves();
  }, []);

  // useEffect(() => {
  //     setFriendsForApproves((prevApprovesFriends) => {
  //         const resultApproves: PlayerListDto[] = [];

  //         offersNewFriends.forEach((offerToFriends) => {
  //             const foundOffer = prevApprovesFriends.find(
  //                 (approve) => approve.nickname === offerToFriends.nickname
  //             );
  //             if (!foundOffer) {
  //                 resultApproves.push(offerToFriends);
  //             }
  //         });

  //         return [...prevApprovesFriends, ...resultApproves];
  //     });

  //     fetchFriendsListForApproves();
  // }, [offersNewFriends]);

  return {
    profile,
    loading,
    login,
    registration,
    // fetchCurrent,
    logout,
    checkExistEmail,
    friendsForApprovers,
    recoveryPassword,
    checkExistRecoveryPasswordToken,
    createRefForRecoveryPassword,
    fetchFriendsListForApproves,
    updateProfile,
  };
};
