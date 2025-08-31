import { useRef, useState } from 'react';
import {
    RoomsApiService,
    MessageEventNames,
    TimeConfig,
    RoomPlayerDto,
} from 'core/api';
import { JSGameService } from 'core/services';
import { Cell, FigureColor, GameResult, Message, MoveData } from 'models';
import { useNavigate } from 'react-router-dom';
import { CFENtoState, stateToCFEN } from 'utils/chess.utils';
import { INITIAL_CELLS } from './useRoom.consts';
import { useGlobalCommonStore } from 'hooks/useGlobalCommonStore';
import { PlayersApiService } from 'core/api/PlayersApiService';

export const useRoom = () => {
    const [roomId, setRoomId] = useState<string>();
    const [gameStarted, setGameStarted] = useState(false);
    const [sse, setSse] = useState<EventSource>();
    const [color, setColor] = useState<FigureColor>();
    const [boardState, setBoardState] = useState<Cell[][]>(INITIAL_CELLS);
    const [currentColor, setCurrentColor] = useState<FigureColor>('white');
    const [moveVector, setMoveVector] = useState<number[][]>();
    const [isWatcher, setIsWatcher] = useState(false);
    const [gameResult, setGameResult] = useState<GameResult>();
    const [offeredDraw, setOfferedDraw] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [offeredRematch, setOfferedRematch] = useState(false);
    const [chatMessages, setChatMessages] = useState<Message[]>([]);
    const [historyMoves, setHistoryMoves] = useState<MoveData[]>([]);
    const [roomPlayer, setRoomPlayer] = useState<RoomPlayerDto>();
    const [roomOpponent, setRoomOpponent] = useState<RoomPlayerDto>();

    // Работа с таймером
    const [whiteTime, setWhiteTime] = useState<number>();
    const [blackTime, setBlackTime] = useState<number>();
    const [roomTimeConfig, setRoomTimeConfig] = useState<TimeConfig>();

    // roomFilled нужно для того чтобы понимать когда комната полностью
    // заполнена игроками, если да, то можем разрешать играть
    // иначе показываем экран "Поиск игрока"
    const [roomFilled, setRoomFilled] = useState(false);

    // Используется для того чтобы
    // не ставить в useState в Game
    // иначе на каждое изменение доски
    // будет заново useEffect вызываться
    const innerBoardState = useRef<typeof INITIAL_CELLS>(INITIAL_CELLS);
    const watchMode = useRef<boolean>(false);

    const navigateTo = useNavigate();
    const globalStore = useGlobalCommonStore();

    const toggleColor = () => {
        setCurrentColor((prevColor) =>
            prevColor === 'white' ? 'black' : 'white'
        );
    };

    const handleSseEvents = (message: MessageEvent<any>) => {
        const { event, body } = JSON.parse(message.data);

        switch (event) {
            case MessageEventNames.startGame:
                setRoomFilled(true);

                if (!!body) {
                    // Если есть body значит был реванш
                    innerBoardState.current = INITIAL_CELLS;
                    setBoardState(INITIAL_CELLS);
                    setGameResult(undefined);
                    setCurrentColor('white');
                    setGameOver(false);
                    setOfferedDraw(false);
                    setOfferedRematch(false);
                    setMoveVector(undefined);
                    setHistoryMoves([]);

                    // Задаем значения из данных реванша
                    setColor(body.playerColor);
                    setWhiteTime(body.timeWhite);
                    setBlackTime(body.timeBlack);
                }

                setGameStarted(true);
                break;

            case MessageEventNames.newMove:
                setOfferedDraw(false);

                const usedState = watchMode.current
                    ? CFENtoState(body.FEN)
                    : innerBoardState.current;

                const updatesState = JSGameService.changeState(
                    usedState,
                    body.figure,
                    body.to,
                    body.from,
                    false
                );

                setMoveVector([body.from, body.to]);
                setBoardState(updatesState);
                setHistoryMoves((prevMoves) => [...prevMoves, body]);
                toggleColor();
                break;

            case MessageEventNames.updateTimer:
                if (body.color === 'white') {
                    setWhiteTime(body.seconds);
                } else {
                    setBlackTime(body.seconds);
                }
                break;

            case MessageEventNames.offerDraw:
                setOfferedDraw(true);
                break;

            case MessageEventNames.endGame:
                setGameResult(body);
                setGameOver(true);
                break;

            case MessageEventNames.rematchOffer:
                setOfferedRematch(true);
                break;

            case MessageEventNames.newChatMessage:
                setChatMessages((prevMessages) => [...prevMessages, body]);
                break;

            case MessageEventNames.setOpponent:
                setRoomOpponent(body.opponent);
                break;

            default:
                break;
        }
    };

    const initSseClient = (roomId: string) => {
        const clientSse = RoomsApiService.subscribeOnRoom(roomId);
        setSse(clientSse);
        clientSse.addEventListener('message', handleSseEvents);
    };

    const regInRoom = async (roomId: string, isWatch = false) => {
        if (isWatch) setRoomFilled(true);

        try {
            const { data } = await RoomsApiService.regInRoom(roomId, {
                isWatch,
            });

            if (data.player) {
                // Значит вошел как игрок
                setColor(data.player.color);
                setGameStarted(data.isStart);

                // И заполним полную инфу об игроке
                setRoomPlayer(data.player);

                if (!!data.opponent) {
                    setRoomOpponent(data.opponent);
                }

                if (data.isStart) setRoomFilled(true);

                if (data.history.length > 0) {
                    const stateFromHistory = CFENtoState(data.history.pop());
                    setBoardState(stateFromHistory);
                    setCurrentColor(data.currentColor);
                    innerBoardState.current = stateFromHistory;
                }
            } else {
                // Иначе вошел как наблюдатель
                if (data.history.length > 0) {
                    const currentState = data.history.pop();
                    setBoardState(CFENtoState(currentState));
                }

                watchMode.current = true;
                setIsWatcher(true);
                setGameStarted(true);
            }

            initSseClient(roomId);
            setRoomId(roomId);
        } catch (error) {
            console.error(error);
        }
    };

    const createRoom = async (
        timeConfig: TimeConfig,
        opponentNickname?: string,
        onSuccess?: (data: any) => void
    ) => {
        try {
            const { data } = await RoomsApiService.createRoom(timeConfig);

            if (!!opponentNickname) {
                // Отправлем приглашение онлайн
                await PlayersApiService.offerNewGame({
                    time: timeConfig.time,
                    timeAdd: timeConfig.timeAdd,
                    nickname: opponentNickname,
                    roomId: data.id,
                });
            }

            globalStore.addStoreItem({ isSelfRoom: true });
            !!onSuccess && onSuccess(data);
            navigateTo('/room/' + data.id);
        } catch (error) {
            console.error(error);
        }
    };

    const randomRoom = async (timeConfig: TimeConfig) => {
        try {
            const { data } = await RoomsApiService.randomRoom(timeConfig);
            globalStore.addStoreItem({ isRandomRoom: true });

            // КОСТЫЛЬ: нужен для того чтобы определить
            // какую комнату из очереди отменять
            globalStore.addStoreItem({
                roomTimeConfig: timeConfig,
            });

            navigateTo('/room/' + data.id);
        } catch (error) {
            console.error(error);
        }
    };

    const cancelRandomRoom = async () => {
        try {
            const { roomTimeConfig } = globalStore.store;

            if (roomTimeConfig) {
                await RoomsApiService.cancelRandomRoom(roomTimeConfig);
                globalStore.removeStoreItem('roomTimeConfig');
                navigateTo('/');
            }
        } catch (error) {
            console.error(error);
        }
    };

    const randomRoomWithRatings = async (timeConfig: TimeConfig) => {
        try {
            const { data } = await RoomsApiService.randomRoomWithRatings(
                timeConfig
            );
            globalStore.addStoreItem({ isRandomRoom: true });

            // КОСТЫЛЬ: нужен для того чтобы определить
            // какую комнату из очереди отменять
            globalStore.addStoreItem({
                roomTimeConfig: timeConfig,
            });

            navigateTo('/room/' + data.id);
        } catch (error) {
            console.error(error);
        }
    };

    const cancelRandomRoomWithRatings = async () => {
        try {
            const { roomTimeConfig } = globalStore.store;

            if (roomTimeConfig) {
                await RoomsApiService.cancelRandomRoomWithRatings(
                    roomTimeConfig
                );
                globalStore.removeStoreItem('roomTimeConfig');
                navigateTo('/');
            }
        } catch (error) {
            console.error(error);
        }
    };

    const fetchRoom = async (roomId: string) => {
        try {
            const { data } = await RoomsApiService.fetchRoomById(roomId);

            setWhiteTime(data.timeConfig.timeWhite);
            setBlackTime(data.timeConfig.timeBlack);
            setRoomTimeConfig(data.timeConfig);

            if (data.playersCount === 2) {
                regInRoom(roomId, true);
            }
        } catch (error) {
            console.error(error);
        }
    };

    const sendChatMessage = async (message: string) => {
        if (roomId) {
            try {
                await RoomsApiService.sendChatMessage(roomId, { message });

                setChatMessages((prevMessages) => [
                    ...prevMessages,
                    {
                        content: message,
                        selfMessage: true,
                        sender: { fullName: 'Вы' },
                    },
                ]);
            } catch (error) {
                console.error(error);
            }
        }
    };

    const sendMove = async (state: Cell[][], move: MoveData) => {
        if (roomId) {
            setOfferedDraw(false);

            try {
                const preparedMove =
                    color === 'white'
                        ? move
                        : JSGameService.reverseMove(move, boardState.length);

                const updatedState =
                    color === 'white'
                        ? state
                        : JSGameService.reverseChessBoard(state);

                setBoardState(updatedState);
                setHistoryMoves((prevMoves) => [...prevMoves, preparedMove]);

                innerBoardState.current = updatedState;

                preparedMove.FEN = stateToCFEN(updatedState);

                await RoomsApiService.newMove(roomId, preparedMove);

                toggleColor();
            } catch (error) {
                console.error(error);
            }
        }
    };

    const offerDraw = async (roomId: string) => {
        try {
            await RoomsApiService.offerDraw(roomId);
        } catch (error) {
            console.error(error);
        }
    };

    const acceptDraw = async (roomId: string) => {
        try {
            await RoomsApiService.acceptDraw(roomId);
        } catch (error) {
            console.error(error);
        }
    };

    const surrender = async (roomId: string) => {
        try {
            await RoomsApiService.surrender(roomId);
        } catch (error) {
            console.error(error);
        }
    };

    const offerRematch = async (roomId: string) => {
        try {
            await RoomsApiService.offerRematch(roomId);
        } catch (error) {
            console.error(error);
        }
    };

    const acceptRematch = async (roomId: string) => {
        try {
            await RoomsApiService.acceptRematch(roomId);
        } catch (error) {
            console.error(error);
        }
    };

    const closeSse = () => {
        if (!!sse) sse.close();
    };

    return {
        gameStarted,
        regInRoom,
        color,
        sendMove,
        boardState,
        currentColor,
        closeSse,
        moveVector,
        isWatcher,
        fetchRoom,
        createRoom,
        gameResult,
        offerDraw,
        acceptDraw,
        offeredDraw,
        surrender,
        gameOver,
        offeredRematch,
        offerRematch,
        acceptRematch,
        randomRoom,
        cancelRandomRoom,
        randomRoomWithRatings,
        cancelRandomRoomWithRatings,
        roomFilled,
        whiteTime,
        blackTime,
        roomTimeConfig,
        chatMessages,
        sendChatMessage,
        historyMoves,
        roomPlayer,
        roomOpponent,
    };
};
