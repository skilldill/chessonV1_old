import { FC, useEffect, useMemo, useState } from 'react';
import styles from './GameAnalizeField.module.css';
import { GameDto } from 'core/api';
import {
    BeatedFiguresIndicator,
    ChessBoard,
    ChessBoardMobile,
    ChessTimerView,
    GameLayout,
    HistoryMovesBlock,
    PlayerInfo,
} from 'core/components';
import { ChessBoardWrap } from 'core/components/ChessBoardWrap';
import { CHESS_BOARD_CONFIG } from 'pages/Game/components/GameField/config';
import { getChessBoardZoom } from 'pages/Game/components/GameField/utils';
import { INITIAL_CELLS } from 'hooks/useRoom/useRoom.consts';
import { IS_MOBILE_WIDTH } from 'core/mobileComponents';
import { BlockWithInnerShadow, BlockWithShadow } from 'shared/components';
import cn from 'classnames';
import {
    Cell,
    FigureColor,
    FigureType,
    GameResultType,
    MoveData,
} from 'models';
import { CFENtoState } from 'utils/chess.utils';
import { getMatchInfoTitle, getResultContent } from 'utils/game.utils';
import { MoveTimeChart } from '../MoveTimeChart';

export type GameAnalizeFieldProps = {
    game?: GameDto;
};

export type ColoredPlayer = {
    nickname: string;
    rating: string;
};

export const GameAnalizeField: FC<GameAnalizeFieldProps> = (props) => {
    const { game } = props;
    const [boardState, setBoardState] = useState(INITIAL_CELLS);
    const [moveVector, setMoveVector] = useState<number[][]>();
    const [currentColor, setCurrentColor] = useState<FigureColor>('white');
    const [currentMoveIndex, setCurrentMoveIndex] = useState(0);

    const [whitePlayer, setWhitePlayer] = useState<ColoredPlayer>();
    const [blackPlayer, setBlackPlayer] = useState<ColoredPlayer>();
    const [whiteTime, setWhiteTime] = useState<number>(0);
    const [blackTime, setBlackTime] = useState<number>(0);

    const Board = IS_MOBILE_WIDTH ? ChessBoardMobile : ChessBoard;

    const gameMovesHistory = useMemo(() => {
        if (!game) return [];

        return game.moves.map((move) => ({
            from: move.from,
            to: move.to,
            figure: {
                type: move.figureType as FigureType,
                color: move.figureColor as FigureColor,
            },
            FEN: move.FEN,
            timeWhite: move.timeWhite,
            timeBlack: move.timeBlack,
        }));
    }, [game]);

    const handleChangeHistory = (moveData: MoveData) => {
        setWhiteTime(moveData.timeWhite!);
        setBlackTime(moveData.timeBlack!);
        const updatedState = CFENtoState(moveData.FEN!);
        setMoveVector([moveData.from, moveData.to]);
        setBoardState(updatedState);
        setCurrentColor(moveData.figure.color === 'white' ? 'black' : 'white');
    };

    const handleChangeBoard = (state: Cell[][], moveData: MoveData) => {
        setCurrentColor(moveData.figure.color === 'white' ? 'black' : 'white');
        setBoardState(state);
    };

    const handleClickChart = (index: number) => {
        setCurrentMoveIndex(index);
        handleChangeHistory(gameMovesHistory[index]);
    };

    useEffect(() => {
        if (!!game && game.moves.length > 0) {
            setCurrentMoveIndex(game.moves.length - 1);
            const lastMove = game.moves[game.moves.length - 1];
            setBoardState(CFENtoState(lastMove.FEN));
            setMoveVector([lastMove.from, lastMove.to]);
            setCurrentColor(
                lastMove.figureColor === 'white' ? 'black' : 'white'
            );

            setWhiteTime(lastMove.timeWhite!);
            setBlackTime(lastMove.timeBlack!);

            setWhitePlayer({
                nickname: game.players[0],
                rating: game.ratings.length > 0 ? game.ratings[0] : '1000?',
            });

            setBlackPlayer({
                nickname: game.players[1],
                rating: game.ratings.length > 0 ? game.ratings[1] : '1000?',
            });
        }
    }, [game]);

    return (
        <GameLayout
            left={
                <div className={cn(['gameSideBlock', styles.sideBlock])}>
                    <div className={styles.infoBlock}>
                        <p className={styles.matchTitle}>
                            {!!game &&
                                getMatchInfoTitle({
                                    time: game.timeConfig.timeWhite,
                                    timeAdd: game.timeConfig.timeAdd,
                                })}
                        </p>

                        <div className={styles.players}>
                            <div className={styles.playerRow}>
                                <PlayerInfo
                                    name={blackPlayer?.nickname || ''}
                                    rating={blackPlayer?.rating}
                                />
                                <div className={styles.markBlock}>
                                    <div
                                        className={cn([
                                            styles.colorMark,
                                            styles.colorMarkBlack,
                                        ])}
                                    />
                                </div>
                            </div>

                            <div className={styles.playerRow}>
                                <PlayerInfo
                                    name={whitePlayer?.nickname || ''}
                                    rating={whitePlayer?.rating}
                                />
                                <div className={styles.markBlock}>
                                    <div
                                        className={cn([
                                            styles.colorMark,
                                            styles.colorMarkWhite,
                                        ])}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <BlockWithShadow title="Время на ход">
                            <MoveTimeChart
                                moves={gameMovesHistory}
                                onClick={handleClickChart}
                            />
                        </BlockWithShadow>
                    </div>
                </div>
            }
            center={
                <div className={styles.gameField}>
                    <div className={styles.timerRow}>
                        <div className={styles.profileBlock}>
                            <PlayerInfo
                                name={blackPlayer?.nickname || ''}
                                rating={blackPlayer?.rating}
                            />
                        </div>
                        {!IS_MOBILE_WIDTH && (
                            <BeatedFiguresIndicator
                                state={boardState}
                                color="black"
                            />
                        )}
                        <ChessTimerView
                            initSeconds={blackTime}
                            seconds={blackTime}
                        />
                    </div>

                    <ChessBoardWrap>
                        <Board
                            watchMode={false}
                            cells={boardState}
                            config={CHESS_BOARD_CONFIG}
                            externalMoveVector={moveVector}
                            externalCurrentColor={currentColor}
                            zoom={getChessBoardZoom()}
                            onChange={handleChangeBoard}
                            onEnd={() => {}}
                        />
                    </ChessBoardWrap>

                    <div className={styles.timerRow}>
                        <div className={styles.profileBlock}>
                            <PlayerInfo
                                name={whitePlayer?.nickname || ''}
                                rating={whitePlayer?.rating}
                            />
                        </div>
                        {!IS_MOBILE_WIDTH && (
                            <BeatedFiguresIndicator
                                state={boardState}
                                color="white"
                            />
                        )}
                        <ChessTimerView
                            initSeconds={whiteTime}
                            seconds={whiteTime}
                        />
                    </div>
                </div>
            }
            right={
                <div className={cn(['gameSideBlock', styles.sideBlock])}>
                    <div className={styles.infoBlock}>
                        <p className={styles.resultGame}>
                            {!!game &&
                                getResultContent({
                                    winColor: game.winner as FigureColor,
                                    resultType: game?.result as GameResultType,
                                })}
                        </p>
                    </div>
                    <BlockWithInnerShadow className={styles.sideBlockContent}>
                        <HistoryMovesBlock
                            moves={gameMovesHistory}
                            onChange={handleChangeHistory}
                            currentMoveIndex={currentMoveIndex}
                        />
                    </BlockWithInnerShadow>
                </div>
            }
        />
    );
};
