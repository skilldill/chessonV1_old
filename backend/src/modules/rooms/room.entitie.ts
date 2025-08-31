import { Subject, Observable, map } from 'rxjs';
import { uuid } from 'short-uuid';
import { FigureColor } from 'src/services/JSGameService/JSGameService.models';
import { getRandomInt } from 'src/shared/utils';
import { RoomPlayer } from './player.entitie';
import {
    TimeConfig,
    MessageEventNames,
    ChatMessage,
    MoveHistory,
} from './rooms.types';
import { createMessage } from './rooms.utils';

export class Room {
    private roomId: string;
    private players: RoomPlayer[] = [];
    private watcherSubject: Subject<any>;
    private movesHistory: MoveHistory[]; // TODO: сделать тип для истории ходов
    private color: string;
    private chatMessages: ChatMessage[];
    private isRatingGame: boolean;
    private isPublicRoom: boolean;

    // Все время задается в секундах
    private time: number;
    private timeAdd: number;
    private timeWhite: number;
    private timeBlack: number;

    // Данные для работы с ничьей
    private drawOffered: boolean;
    private howOfferedDraw: string;

    constructor(timeConfig: TimeConfig, isPublic: boolean) {
        this.roomId = uuid();
        this.watcherSubject = new Subject();
        this.movesHistory = [];
        this.chatMessages = [];
        this.color = 'white';
        this.drawOffered = false;
        this.isRatingGame = true;
        this.isPublicRoom = isPublic;

        // Работа с временем комнаты
        this.time = timeConfig.time;
        this.timeAdd = timeConfig.timeAdd;
        this.timeWhite = timeConfig.timeWhite || timeConfig.time;
        this.timeBlack = timeConfig.timeBlack || timeConfig.time;
    }

    get id() {
        return this.roomId;
    }

    get playersCount() {
        return this.players.length;
    }

    get history() {
        return this.movesHistory;
    }

    get currentColor() {
        return this.color;
    }

    get hasOfferDraw() {
        return this.drawOffered;
    }

    get playerIdOfferedDraw() {
        return this.howOfferedDraw;
    }

    get timeConfig(): TimeConfig {
        return {
            time: this.time,
            timeAdd: this.timeAdd,
            timeWhite: this.timeWhite,
            timeBlack: this.timeBlack,
        };
    }

    get withRating(): boolean {
        return this.isRatingGame;
    }

    get isPublic(): boolean {
        return this.isPublicRoom;
    }

    setIsRatingGame(value: boolean) {
        // Если параметр isRatingGame
        // стал отрицательным, то менять
        // его больше нельзя
        if (!!this.isRatingGame) this.isRatingGame = value;
    }

    clearHistory() {
        this.movesHistory = [];
    }

    // Проверка что пользователь есть в комнате
    checkPlayerInRoom(playerId: string) {
        const foundPlayer = this.players.find(
            (player) => player.id === playerId,
        );

        return !!foundPlayer;
    }

    // Проверка что пользователь есть в комнате nickname
    checkPlayerInRoomByNickname(nickname: string) {
        const foundPlayer = this.players.find(
            (player) => player.nickname === nickname,
        );

        return !!foundPlayer;
    }

    addPlayer(player: RoomPlayer, isAuth = true) {
        if (this.players.length === 2)
            throw new Error('В комнате не может быть больше двух игроков');

        if (this.players.length === 0) {
            player.color = getRandomInt(2) === 0 ? 'white' : 'black';
        }

        if (this.players.length === 1) {
            player.color =
                this.players[0].color === 'white' ? 'black' : 'white';
        }

        // Если есть хоть один анонимный игрок
        // то игра без рейтинга
        if (!isAuth) this.setIsRatingGame(false);

        this.players.push(player);
    }

    addMoveInHistory(move: any) {
        this.movesHistory.push(move);
        this.setCurrentColor(move.figure.color === 'white' ? 'black' : 'white');
    }

    getPlayerById(playerId: string): RoomPlayer {
        return this.players.find(({ id }) => id === playerId);
    }

    getOpponentPlayerById(playerId: string): RoomPlayer {
        return this.players.find(({ id }) => id !== playerId);
    }

    subscribeToWatch(): Observable<any> {
        return this.watcherSubject.pipe(map((value) => ({ data: value })));
    }

    newMessageForWatchers(data: any) {
        return this.watcherSubject.next(data);
    }

    setCurrentColor(value: string) {
        this.color = value;
    }

    // Для определения была ли предложена ничья
    // чтобы потом валидировать
    // что пользователь просто так не отправил
    // действие "принять ничью"
    setHasDrawOffer(playerId: string) {
        this.drawOffered = true;
        this.howOfferedDraw = playerId;
    }

    cancelDrawOffer() {
        this.drawOffered = false;
    }

    prepareForRematch() {
        this.timeWhite = this.time;
        this.timeBlack = this.time;
        this.movesHistory = [];
        this.color = 'white';
        this.players.forEach((player) => {
            const updatedColor = player.color === 'white' ? 'black' : 'white';
            player.color = updatedColor;
            player.newMessage(
                createMessage(MessageEventNames.startGame, {
                    playerColor: updatedColor as FigureColor,
                    timeWhite: this.timeWhite,
                    timeBlack: this.timeBlack,
                }),
            );
        });
    }

    // Работа с временем белых
    downTimeWhite() {
        this.timeWhite = this.timeWhite - 1;

        const whitePlayer = this.players.find(
            (player) => player.color === 'white',
        );
        const blackPlayer = this.players.find(
            (player) => player.color === 'black',
        );

        whitePlayer.newMessage(
            createMessage(MessageEventNames.updateTimer, {
                seconds: this.timeWhite,
                color: 'white',
            }),
        );

        blackPlayer.newMessage(
            createMessage(MessageEventNames.updateTimer, {
                seconds: this.timeWhite,
                color: 'white',
            }),
        );

        return this.timeWhite;
    }

    upTimeWhite() {
        this.timeWhite = this.timeWhite + this.timeAdd;

        const whitePlayer = this.players.find(
            (player) => player.color === 'white',
        );
        const blackPlayer = this.players.find(
            (player) => player.color === 'black',
        );

        blackPlayer.newMessage(
            createMessage(MessageEventNames.updateTimer, {
                seconds: this.timeWhite,
                color: 'white',
            }),
        );

        whitePlayer.newMessage(
            createMessage(MessageEventNames.updateTimer, {
                seconds: this.timeWhite,
                color: 'white',
            }),
        );

        return this.timeWhite;
    }

    // Работа с временем черных
    downTimeBlack() {
        this.timeBlack = this.timeBlack - 1;

        const whitePlayer = this.players.find(
            (player) => player.color === 'white',
        );
        const blackPlayer = this.players.find(
            (player) => player.color === 'black',
        );

        whitePlayer.newMessage(
            createMessage(MessageEventNames.updateTimer, {
                seconds: this.timeBlack,
                color: 'black',
            }),
        );

        blackPlayer.newMessage(
            createMessage(MessageEventNames.updateTimer, {
                seconds: this.timeBlack,
                color: 'black',
            }),
        );

        return this.timeBlack;
    }

    upTimeBlack() {
        this.timeBlack = this.timeBlack + this.timeAdd;

        const whitePlayer = this.players.find(
            (player) => player.color === 'white',
        );
        const blackPlayer = this.players.find(
            (player) => player.color === 'black',
        );

        blackPlayer.newMessage(
            createMessage(MessageEventNames.updateTimer, {
                seconds: this.timeBlack,
                color: 'black',
            }),
        );

        whitePlayer.newMessage(
            createMessage(MessageEventNames.updateTimer, {
                seconds: this.timeBlack,
                color: 'black',
            }),
        );

        return this.timeBlack;
    }

    sendMessage(playerId: string, chatMessage: string) {
        this.chatMessages.push({ playerId, message: chatMessage });

        const opponent = this.getOpponentPlayerById(playerId);

        // TODO: при реальном игроке брать реальные данные
        const message = createMessage(MessageEventNames.newChatMessage, {
            content: chatMessage,
            sender: { fullName: 'Аноним' },
        });
        opponent.newMessage(message);
    }
}
