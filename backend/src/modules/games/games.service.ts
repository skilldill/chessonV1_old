import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Game } from './schemas';
import { MoveHistory } from '../rooms/rooms.types';
import { mapGameToGameListDto, mapMovesForSave } from './games.utils';
import { getExceptionData } from 'src/shared/utils';

@Injectable()
export class GamesService {
    constructor(
        @InjectModel(Game.name) private readonly gameModel: Model<Game>,
    ) {}

    async saveGame(
        nicknames: string[],
        colors: string[],
        ratings: string[],
        moves: MoveHistory[],
        timeAdd: number,
        startTimeWhite: number,
        startTimeBlack: number,
        lastTimeWhite: number,
        lastTimeBlack: number,
        result: string,
        winner: string,
        isPublic: boolean,
    ) {
        try {
            const gameForSave = {
                players: nicknames,
                colors,
                ratings,
                timeConfig: {
                    timeWhite: startTimeWhite,
                    timeBlack: startTimeBlack,
                    timeAdd,
                },
                result,
                winner,
                isPublic,
                endTimes: {
                    timeWhite: lastTimeWhite,
                    timeBlack: lastTimeBlack,
                },
                moves: moves.map(mapMovesForSave),
                date: new Date().toDateString(),
            };

            await this.gameModel.create(gameForSave);
        } catch (error) {
            console.error(error);
        }
    }

    async getGameById(id: string) {
        try {
            const game = await this.gameModel.findById(id).exec();
            if (!game)
                throw new NotFoundException(
                    getExceptionData('Игра не найдена'),
                );
            return game;
        } catch (error) {
            console.error(error);
        }
    }

    async getPlayerGames(nickname: string) {
        try {
            const games = await this.gameModel
                .find({ players: nickname })
                .exec();
            return games.map(mapGameToGameListDto);
        } catch (error) {
            console.error(error);
        }
    }

    async getLastGames() {
        try {
            const games = await this.gameModel
                .find({ isPublic: true, 'moves.0': { $exists: true } })
                .limit(100)
                .exec();
            return games.map(mapGameToGameListDto);
        } catch (error) {
            console.error(error);
        }
    }

    async getGamesCount() {
        try {
            const allGames = await this.gameModel.find().exec();
            return allGames.length;
        } catch(error) {
            console.error(error);
        }
    }

    async getGamesAllGames() {
        try {
            const allGames = await this.gameModel.find().exec();
            return {
                count: allGames.length,
                games: allGames.map(mapGameToGameListDto),
            };
        } catch(error) {
            console.error(error);
        }
    }
}
