import { FC } from 'react';
import {
    BeatedFiguresIndicator,
    ChessBoard,
    ChessBoardMobile,
    GameLayout,
    PlayerInfo,
} from 'core/components';
import { Cell, FigureColor, Message, MoveData } from 'models';
import { CHESS_BOARD_CONFIG } from './config';
import { getChessBoardZoom } from './utils';
import styles from './GameField.module.css';
import { ChessTimerView } from 'core/components/ChessTimerView';
import { Button } from 'shared/components';
import { ChessBoardWrap } from 'core/components/ChessBoardWrap';
import { GameMobileLayout, IS_MOBILE_WIDTH } from 'core/mobileComponents';
import { LeftBlock } from '../LeftBlock';
import { RoomPlayerDto, TimeConfig } from 'core/api';
import { RightBlock } from '../RightBlock';
import { FlagSVG, HandshakeSVG } from 'shared/icons';

type GameFieldProps = {
    isWatcher: boolean;
    boardState: Cell[][];
    color: FigureColor;
    currentColor: FigureColor;
    moveVector?: number[][];
    offeredDraw?: boolean;
    gameOver?: boolean;
    offeredRematch?: boolean;
    whiteTime?: number;
    blackTime?: number;
    timeConfig?: TimeConfig;
    chatMessages?: Message[];
    historyMoves: MoveData[];
    roomPlayer?: RoomPlayerDto;
    roomOpponent?: RoomPlayerDto;

    onSendMove: (state: Cell[][], moveData: MoveData) => void;
    onSendChatMessage: (message: string) => void;
    onBack: () => void;
    onOfferDraw: () => void;
    onAcceptDraw: () => void;
    onSurrender: () => void;
    onOfferRematch: () => void;
    onAcceptRematch: () => void;
};

export const GameField: FC<GameFieldProps> = (props) => {
    const {
        isWatcher,
        boardState,
        color,
        currentColor,
        moveVector,
        offeredDraw,
        gameOver,
        offeredRematch,
        whiteTime = 0,
        blackTime = 0,
        timeConfig,
        chatMessages = [],
        historyMoves,
        roomPlayer,
        roomOpponent,

        onSendMove,
        onBack,
        onOfferDraw,
        onAcceptDraw,
        onSurrender,
        onOfferRematch,
        onAcceptRematch,
        onSendChatMessage,
    } = props;

    const Board = IS_MOBILE_WIDTH ? ChessBoardMobile : ChessBoard;

    return (
        <GameLayout
            left={
                <LeftBlock
                    messages={chatMessages}
                    onSendMessage={onSendChatMessage}
                    color={color}
                    timeConfig={timeConfig}
                    roomPlayer={roomPlayer}
                    roomOpponent={roomOpponent}
                />
            }
            center={
                <GameMobileLayout
                    messages={chatMessages}
                    timeConfig={timeConfig}
                    onSendMessage={onSendChatMessage}
                >
                    <div className={styles.gameField}>
                        <div className={styles.timerRow}>
                            <div className={styles.profileBlock}>
                                <PlayerInfo
                                    name={roomOpponent?.nickname || ''}
                                    rating={roomOpponent?.rating}
                                    country={roomOpponent?.country}
                                />
                            </div>
                            {!IS_MOBILE_WIDTH && (
                                <BeatedFiguresIndicator
                                    state={boardState}
                                    color={
                                        color === 'white' ? 'black' : 'white'
                                    }
                                />
                            )}
                            <ChessTimerView
                                initSeconds={
                                    color === 'white' ? blackTime : whiteTime
                                }
                                seconds={
                                    color === 'white' ? blackTime : whiteTime
                                }
                                active={color !== currentColor}
                            />
                        </div>

                        <ChessBoardWrap reverse={color === 'black'}>
                            <Board
                                watchMode={isWatcher}
                                cells={boardState}
                                playerColor={color}
                                reverse={color === 'black'}
                                config={CHESS_BOARD_CONFIG}
                                externalCurrentColor={currentColor}
                                externalMoveVector={moveVector}
                                zoom={getChessBoardZoom()}
                                onChange={onSendMove}
                                onEnd={(result) => {
                                    console.log(result);
                                }}
                            />
                        </ChessBoardWrap>

                        <div className={styles.timerRow}>
                            <div className={styles.profileBlock}>
                                <PlayerInfo
                                    name={roomPlayer?.nickname || ''}
                                    rating={roomPlayer?.rating}
                                    country={roomPlayer?.country}
                                />
                            </div>
                            {!IS_MOBILE_WIDTH && (
                                <BeatedFiguresIndicator
                                    state={boardState}
                                    color={color}
                                />
                            )}
                            <ChessTimerView
                                initSeconds={
                                    color === 'white' ? whiteTime : blackTime
                                }
                                seconds={
                                    color === 'white' ? whiteTime : blackTime
                                }
                                active={color === currentColor}
                            />
                        </div>

                        {IS_MOBILE_WIDTH && (
                            <div className={styles.controls}>
                                {!isWatcher && !gameOver && (
                                    <div className={styles.controlsRow}>
                                        {offeredDraw ? (
                                            <Button
                                                blink
                                                fluid
                                                onClick={onAcceptDraw}
                                            >
                                                Принять ничью
                                            </Button>
                                        ) : (
                                            <Button
                                                fluid
                                                onClick={onOfferDraw}
                                                icon={
                                                    <HandshakeSVG color="#fff" />
                                                }
                                            >
                                                Ничья
                                            </Button>
                                        )}

                                        <Button
                                            fluid
                                            onClick={onSurrender}
                                            icon={<FlagSVG color="#fff" />}
                                        >
                                            Сдаться
                                        </Button>
                                    </div>
                                )}

                                {gameOver && (
                                    <>
                                        {offeredRematch ? (
                                            <Button
                                                blink
                                                fluid
                                                onClick={onAcceptRematch}
                                            >
                                                Принять реванш
                                            </Button>
                                        ) : (
                                            <Button
                                                fluid
                                                onClick={onOfferRematch}
                                            >
                                                Реванш
                                            </Button>
                                        )}
                                    </>
                                )}

                                {(gameOver || isWatcher) && (
                                    <Button fluid onClick={onBack}>
                                        Выйти
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>
                </GameMobileLayout>
            }
            right={
                <RightBlock
                    isWatcher={isWatcher}
                    gameOver={gameOver}
                    offeredDraw={offeredDraw}
                    offeredRematch={offeredRematch}
                    historyMoves={historyMoves}
                    onAcceptDraw={onAcceptDraw}
                    onAcceptRematch={onAcceptRematch}
                    onOfferDraw={onOfferDraw}
                    onOfferRematch={onOfferRematch}
                    onSurrender={onSurrender}
                    onBack={onBack}
                />
            }
        />
    );
};
