import { GameDto, GameListDto, GamesApiService } from 'core/api';
import { useLoading } from 'hooks/useLoading';
import { useState } from 'react';

export const useGames = () => {
    const { loading, startLoad, stopLoad } = useLoading();
    const [games, setGames] = useState<GameListDto[]>([]);
    const [game, setGame] = useState<GameDto>();

    const fetchLastGames = async () => {
        startLoad();

        try {
            const { data } = await GamesApiService.getLastGames();
            setGames(data);
        } catch (error) {
            console.error(error);
        } finally {
            stopLoad();
        }
    };

    const fetchPlayerGames = async (nickname: string) => {
        startLoad();

        try {
            const { data } = await GamesApiService.getPlayerGames(nickname);
            setGames(data);
        } catch (error) {
            console.error(error);
        } finally {
            stopLoad();
        }
    };

    const fetchGame = async (id: string) => {
        startLoad();

        try {
            const { data } = await GamesApiService.getGameById(id);
            setGame(data);
        } catch (error) {
            console.error(error);
        } finally {
            stopLoad();
        }
    };

    return {
        games,
        game,
        fetchLastGames,
        fetchPlayerGames,
        fetchGame,
        gamesLoading: loading,
    };
};
