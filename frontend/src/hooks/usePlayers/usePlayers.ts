import {
    PlayerDto,
    PlayerListDto,
    PlayersApiService,
} from 'core/api/PlayersApiService';
import { useProfile } from 'core/context/Profile/useProfile';
import { useLoading } from 'hooks/useLoading';
import { useState } from 'react';

export const usePlayers = () => {
    const { fetchFriendsListForApproves } = useProfile();
    const [players, setPlayers] = useState<PlayerListDto[]>([]);
    const [player, setPlayer] = useState<PlayerDto>();
    const [friends, setFriends] = useState<PlayerListDto[]>([]);

    // Манипуляция на заявку в друзья
    const [isFriend, setIsFriend] = useState<boolean>();
    const [inWaitListToFriends, setInWaitListToFriends] = useState<boolean>();

    const commonLoader = useLoading();
    const friendsLoader = useLoading();
    const friendsManipulationsLoader = useLoading();

    /**
     * Проверка на то находится ли профиль у игрока в друзьях
     * @param nickname никнейм игрока
     */
    const checkInFriends = async (nickname: string) => {
        try {
            return await PlayersApiService.checkInFriends(nickname);
        } catch (error) {
            console.error(error);
        }
    };

    /**
     * Проверка на то что игроку отправлена заявка в друзья
     * @param nickname никнейм игрока
     */
    const checkFriendInWaitList = async (nickname: string) => {
        try {
            return await PlayersApiService.checkFriendInWaitList(nickname);
        } catch (error) {
            console.error(error);
        }
    };

    const fetchPlayers = async () => {
        commonLoader.startLoad();

        try {
            const { data } = await PlayersApiService.getPlayers();
            setPlayers(data);
        } catch (error) {
            console.error(error);
        } finally {
            commonLoader.stopLoad();
        }
    };

    const fetchPlayer = async (nickname: string) => {
        commonLoader.startLoad();

        try {
            const { data } = await PlayersApiService.getPlayerByNickname(
                nickname
            );

            const checkIsFriendResponse = await checkInFriends(nickname);
            const checkInWaitListResponse = await checkFriendInWaitList(
                nickname
            );

            setIsFriend(checkIsFriendResponse?.data);
            setInWaitListToFriends(checkInWaitListResponse?.data);
            setPlayer(data);
        } catch (error) {
            console.error(error);
        } finally {
            commonLoader.stopLoad();
        }
    };

    const fetchFriends = async (nickname: string) => {
        friendsLoader.startLoad();

        try {
            const { data } = await PlayersApiService.getPlayerFriends(nickname);
            setFriends(data);
        } catch (error) {
            console.error(error);
        } finally {
            friendsLoader.stopLoad();
        }
    };

    const inviteToFriends = async (nickname: string) => {
        friendsManipulationsLoader.startLoad();

        try {
            const { data } = await PlayersApiService.inviteToFriends(nickname);
            setIsFriend(data.inFriends);

            // Обновляем список друзей
            if (data.inFriends) {
                fetchFriends(nickname);
                fetchFriendsListForApproves();
            }

            // Проверяем что игрок добавился в лист запрошеных друзей
            const checkInWaitListResponse = await checkFriendInWaitList(
                nickname
            );
            setInWaitListToFriends(checkInWaitListResponse?.data);
        } catch (error) {
            console.error(error);
        } finally {
            friendsManipulationsLoader.stopLoad();
        }
    };

    const removeInviteToFriends = async (nickname: string) => {
        friendsManipulationsLoader.startLoad();

        try {
            await PlayersApiService.removeInviteToFriends(nickname);
            setIsFriend(false);

            // Проверяем что игрока нет в листе запрошеных друзей
            const checkInWaitListResponse = await checkFriendInWaitList(
                nickname
            );
            setInWaitListToFriends(checkInWaitListResponse?.data);
        } catch (error) {
            console.error(error);
        } finally {
            friendsManipulationsLoader.stopLoad();
        }
    };

    const removeApproveToFriends = async (nickname: string) => {
        friendsManipulationsLoader.startLoad();

        try {
            await PlayersApiService.removeApproveToFriends(nickname);
            setIsFriend(false);
            fetchFriendsListForApproves();
        } catch (error) {
            console.error(error);
        } finally {
            friendsManipulationsLoader.stopLoad();
        }
    };

    const removeFriend = async (nickname: string) => {
        friendsManipulationsLoader.startLoad();

        try {
            await PlayersApiService.removeFriend(nickname);
            setIsFriend(false);

            // Проверяем что игрока нет в листе запрошеных друзей
            const checkInWaitListResponse = await checkFriendInWaitList(
                nickname
            );
            setInWaitListToFriends(checkInWaitListResponse?.data);
        } catch (error) {
            console.error(error);
        } finally {
            friendsManipulationsLoader.stopLoad();
        }
    };

    return {
        player,
        players,
        friends,
        fetchPlayer,
        fetchPlayers,
        fetchFriends,
        checkInFriends,
        isFriend,
        inviteToFriends,
        removeInviteToFriends,
        removeApproveToFriends,
        checkFriendInWaitList,
        inWaitListToFriends,
        removeFriend,
        playersLoading: commonLoader.loading,
        friendsLoading: friendsLoader.loading,
        friendsManipulationLoading: friendsManipulationsLoader.loading,
    };
};
