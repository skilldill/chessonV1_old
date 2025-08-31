import { ConflictException, Injectable } from '@nestjs/common';
import {
    FigureColor,
    GameResult,
    MoveData,
} from 'src/services/JSGameService/JSGameService.models';
import {
    MessageEventNames,
    PlayerRatingCalcDto,
    TimeConfig,
} from './rooms.types';
import {
    checkGameResult,
    createMessage,
    createPlayer,
    createRoom,
    getCurrentRatingByType,
    getMatchTypeByTime,
    getScoresForMatch,
    getTimerName,
} from './rooms.utils';
import { Room } from './room.entitie';
import { JSGameService } from 'src/services/JSGameService';
import { PlayersService } from '../players/players.service';
import { RoomPlayer } from './player.entitie';
import { calcRating } from 'src/services/JSGameService/calcRating';
import { GamesService } from '../games/games.service';
import { getExceptionData } from 'src/shared/utils';

@Injectable()
export class RoomsService {
    private roomsMap: Map<string, Room> = new Map();
    private timersMap: Map<string, NodeJS.Timer> = new Map();

    constructor(
        private playersService: PlayersService,
        private gamesService: GamesService,
    ) {}

    createRoom(timeConfig: TimeConfig, isPublic = false): Room {
        const room = createRoom(timeConfig, isPublic);
        this.roomsMap.set(room.id, room);

        return room;
    }

    async regInRoom(roomId: string, headers: any) {
        const room = this.roomsMap.get(roomId);
        let player: RoomPlayer;
        let withRatingGame = true;

        // Когда пользователь авторизован
        if (!!headers.authorization) {
            const authPlayer =
                await this.playersService.getCurrentPlayerByHeaderAuthorization(
                    headers,
                );

            // Прверяем на то что игрок не играет сам с собой
            if (
                room.playersCount === 1 &&
                room.withRating &&
                room.checkPlayerInRoomByNickname(authPlayer.nickname)
            ) {
                throw new ConflictException(
                    getExceptionData(
                        'Пользователь с таким никнеймом уже в игре',
                    ),
                );
            }

            // Вытаскиваем тип рейтинга по времени игры
            const ratingType = getMatchTypeByTime(room.timeConfig.time);

            // Вытаскиваем текущий рейтинг
            const currentRatingByType = getCurrentRatingByType(
                authPlayer,
                ratingType,
            ).value;

            // По количеству игр (рейтинга) определяем стабилизировался ли
            // рейтинг чтобы добавить или нет знак вопроса рядом
            const ratingCalibrated = authPlayer.rating[ratingType].length > 30;

            const rating = `${currentRatingByType}${
                ratingCalibrated ? '' : '?'
            }`;

            player = createPlayer(
                authPlayer.nickname,
                rating,
                authPlayer.country,
            );
            room.setIsRatingGame(true);
        } else {
            player = createPlayer('Аноним', '1000?');
            withRatingGame = false;
        }

        room.addPlayer(player, withRatingGame);

        return player;
    }

    async calcNewRating(
        firstPlayer: PlayerRatingCalcDto,
        secondPlayer: PlayerRatingCalcDto,
    ) {
        try {
            // Подготовка данных для первого игрока
            const firstPlayerDto =
                await this.playersService.getPlayerByNickname(
                    firstPlayer.nickname,
                );
            const firstPlayerGamesCount =
                firstPlayerDto.rating[firstPlayer.ratingType].length;
            const firstPlayerCurrentRating = getCurrentRatingByType(
                firstPlayerDto,
                firstPlayer.ratingType,
            ).value;
            const firstPlayerScoreForMatch = getScoresForMatch(
                firstPlayer.win,
                secondPlayer.win,
            );

            // Подготовка данных для второго игрока
            const secondPlayerDto =
                await this.playersService.getPlayerByNickname(
                    secondPlayer.nickname,
                );
            const secondPlayerGamesCount =
                secondPlayerDto.rating[secondPlayer.ratingType].length;
            const secondPlayerCurrentRating = getCurrentRatingByType(
                secondPlayerDto,
                secondPlayer.ratingType,
            ).value;
            const secondPlayerScoreForMatch = getScoresForMatch(
                secondPlayer.win,
                firstPlayer.win,
            );

            // Обновление рейтинга для первого игрока
            const updatedRatingFirstPlayer = calcRating(
                parseInt(firstPlayerCurrentRating),
                firstPlayerGamesCount,
                parseInt(secondPlayerCurrentRating),
                firstPlayerScoreForMatch,
            );

            await this.playersService.updateRatingByType(
                firstPlayer.nickname,
                updatedRatingFirstPlayer,
                firstPlayer.ratingType,
            );

            // Обновление рейтинга для второго игрока
            const updatedRatingSecondPlayer = calcRating(
                parseInt(secondPlayerCurrentRating),
                secondPlayerGamesCount,
                parseInt(firstPlayerCurrentRating),
                secondPlayerScoreForMatch,
            );

            await this.playersService.updateRatingByType(
                secondPlayer.nickname,
                updatedRatingSecondPlayer,
                secondPlayer.ratingType,
            );
        } catch (error) {
            console.error(error);
        }
    }

    endGame(room: Room, playerId: string, gameResult: GameResult) {
        const player = room.getPlayerById(playerId);
        const opponent = room.getOpponentPlayerById(playerId);

        let winColor: FigureColor;

        if (gameResult.resultType === 'timeout') {
            winColor = gameResult.winColor;
        } else {
            //  КОСТЫЛЬ: что-то в JsChessService с определением цвета пока что будет так
            winColor = gameResult.winColor === 'white' ? 'black' : 'white';
        }

        const gameResultMessage = createMessage<GameResult>(
            MessageEventNames.endGame,
            {
                ...gameResult,
                winColor,
            },
        );

        if (room.withRating) {
            const firstPlayer: PlayerRatingCalcDto = {
                nickname: player.nickname,
                ratingType: getMatchTypeByTime(room.timeConfig.time),
                win:
                    gameResult.resultType === 'draw' ||
                    gameResult.resultType === 'pat'
                        ? false
                        : player.color === winColor,
            };

            const secondPlayer: PlayerRatingCalcDto = {
                nickname: opponent.nickname,
                ratingType: getMatchTypeByTime(room.timeConfig.time),
                win:
                    gameResult.resultType === 'draw' ||
                    gameResult.resultType === 'pat'
                        ? false
                        : opponent.color === winColor,
            };

            // TODO: На данный момент рейтинг не считаем вообще
            // this.calcNewRating(firstPlayer, secondPlayer); 
        }

        opponent.newMessage(gameResultMessage);
        player.newMessage(gameResultMessage);
        room.newMessageForWatchers(gameResultMessage);

        // Сохранение партии в базу
        let winForSave: string = '';
        if (gameResult.resultType === 'timeout') {
            winForSave = gameResult.winColor;
        } else {
            if (gameResult.resultType !== 'draw') {
                winForSave =
                    gameResult.winColor === 'white' ? 'black' : 'white';
            }
        }

        this.gamesService.saveGame(
            [player.nickname, opponent.nickname],
            [player.color, opponent.color],
            [player.rating, opponent.rating],
            room.history,
            room.timeConfig.timeAdd,
            room.timeConfig.time,
            room.timeConfig.time,
            room.timeConfig.timeWhite,
            room.timeConfig.timeBlack,
            gameResult.resultType,
            winForSave,
            room.isPublic,
        );

        // Очищаем таймеры комнаты
        if (this.timersMap.get(getTimerName(room, 'white'))) {
            clearInterval(this.timersMap.get(getTimerName(room, 'white')));
            this.timersMap.delete(getTimerName(room, 'white'));
        }

        if (this.timersMap.get(getTimerName(room, 'black'))) {
            clearInterval(this.timersMap.get(getTimerName(room, 'black')));
            this.timersMap.delete(getTimerName(room, 'black'));
        }
    }

    newMove(room: Room, playerId: string, move: MoveData) {
        // Если делаем ход, то отменяем предложение на ничью
        if (room.hasOfferDraw) {
            room.cancelDrawOffer();
        }

        // Если сохранено 2 хода,
        // Значит оба игрока сходили и таймеры запущены
        // Только после этого можно прибавлять время за ход
        // Добавляем время за ход
        if (room.history.length > 2) {
            if (move.figure.color === 'white') room.upTimeWhite();
            else room.upTimeBlack();
        }

        // Работаем с таймером
        // Включаем таймеры после первого хода
        if (room.history.length > 0) {
            // Удаляем прошлый таймер если он есть
            if (this.timersMap.get(getTimerName(room, move.figure.color))) {
                clearInterval(
                    this.timersMap.get(getTimerName(room, move.figure.color)),
                );
                this.timersMap.delete(getTimerName(room, move.figure.color));
            }

            const nextColor: FigureColor =
                move.figure.color === 'white' ? 'black' : 'white';

            // Запускаем таймер для следующего цвета
            const timerId = setInterval(() => {
                if (nextColor === 'white') {
                    const whiteSeconds = room.downTimeWhite();

                    if (whiteSeconds === 0) {
                        this.endGame(room, playerId, {
                            winColor: 'black',
                            resultType: 'timeout',
                        });
                    }
                } else {
                    const blackSeconds = room.downTimeBlack();

                    if (blackSeconds === 0) {
                        this.endGame(room, playerId, {
                            winColor: 'white',
                            resultType: 'timeout',
                        });
                    }
                }
            }, 1000);

            this.timersMap.set(getTimerName(room, nextColor), timerId);
        }

        // Передаем аппоненту сообщение о ходе
        const opponent = room.getOpponentPlayerById(playerId);
        const messageData = {
            ...move,
            ...room.timeConfig,
        };
        opponent.newMessage(
            createMessage(MessageEventNames.newMove, messageData),
        );
        room.newMessageForWatchers(
            createMessage(MessageEventNames.newMove, messageData),
        );
        room.addMoveInHistory({ ...move, ...room.timeConfig });

        if (JSGameService.detectDrawByRepeatMoves(room.history)) {
            this.endGame(room, playerId, { resultType: 'draw' });
            return;
        }

        // Проверяем окончена ли игра
        const gameResult = checkGameResult(move);

        // Проверяем есть ли окончание игры
        if (!!gameResult) {
            this.endGame(room, playerId, gameResult);
        }
    }

    getRoom(roomId: string): Room {
        return this.roomsMap.get(roomId);
    }

    offerDraw(room: Room, playerId: string) {
        const opponent = room.getOpponentPlayerById(playerId);
        const drawOfferMessage = createMessage(MessageEventNames.offerDraw);

        opponent.newMessage(drawOfferMessage);
        room.setHasDrawOffer(playerId);
    }

    acceptOfferDraw(room: Room, playerId: string) {
        const opponent = room.getOpponentPlayerById(playerId);

        // Важно чтобы принять ничью мог только игрок, который не предлагал ничью
        if (room.hasOfferDraw && room.playerIdOfferedDraw === opponent.id) {
            this.endGame(room, playerId, { resultType: 'draw' });
        }
    }

    surrender(room: Room, playerId: string) {
        const opponent = room.getOpponentPlayerById(playerId);

        const gameResult: GameResult = {
            resultType: 'surrender',
            winColor: opponent.color as FigureColor,
        };

        this.endGame(room, playerId, gameResult);
    }

    offerRematch(room: Room, playerId: string) {
        const opponent = room.getOpponentPlayerById(playerId);
        const gameResultMessage = createMessage<GameResult>(
            MessageEventNames.rematchOffer,
        );

        opponent.newMessage(gameResultMessage);
    }

    acceptRematch(room: Room) {
        room.clearHistory();
        room.prepareForRematch();
    }
}
