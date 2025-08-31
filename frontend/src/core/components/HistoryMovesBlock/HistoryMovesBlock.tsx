import { FC, useCallback, useEffect, useRef, useState } from 'react';
import { MoveData } from 'models';
import {
    DoubleNextPlaySVG,
    DoublePrevPlaySVG,
    NextPlaySVG,
    PrevPlaySVG,
} from 'shared/icons';
import {
    getReadableMoveNotation,
    groupByTwoMoves,
} from './HistoryMovesBlock.utils';
import styles from './HistoryMovesBlock.module.css';
import cn from 'classnames';
import { Tooltip } from 'shared/components';

export type HistoryMovesBlockProps = {
    moves: MoveData[];
    currentMoveIndex?: number;
    onChange: (move: MoveData) => void;
};

export const HistoryMovesBlock: FC<HistoryMovesBlockProps> = (props) => {
    const { moves, onChange, currentMoveIndex = 0 } = props;

    const movesListRef = useRef<HTMLDivElement>(null);

    const [_, setMoveIndex] = useState<number>();

    useEffect(() => {
        if (!!movesListRef.current) {
            movesListRef.current.scrollTop = movesListRef.current.scrollHeight;
        }
    }, [movesListRef, moves]);

    useEffect(() => {
        if (currentMoveIndex) {
            setMoveIndex(currentMoveIndex);
        }
    }, [currentMoveIndex, moves]);

    const goToFirstMove = useCallback(() => {
        if (moves.length === 0) return;

        setMoveIndex(0);
        onChange(moves[0]);
    }, [onChange, moves]);

    const goToLastMove = useCallback(() => {
        if (moves.length === 0) return;

        setMoveIndex(moves.length - 1);
        onChange(moves[moves.length - 1]);
    }, [moves]);

    const nextMove = useCallback(() => {
        if (moves.length === 0) return;

        setMoveIndex((prevMoveIndex) => {
            if (prevMoveIndex === moves.length - 1) return prevMoveIndex;

            if (prevMoveIndex === undefined) {
                onChange(moves[0]);
                return 0;
            }

            onChange(moves[prevMoveIndex + 1]);
            return prevMoveIndex + 1;
        });
    }, [moves]);

    const prevMove = useCallback(() => {
        if (moves.length === 0) return;

        setMoveIndex((prevMoveIndex) => {
            if (!prevMoveIndex) return prevMoveIndex;

            onChange(moves[prevMoveIndex! - 1]);
            return prevMoveIndex! - 1;
        });
    }, [moves]);

    const getMoveNotation = useCallback((move: MoveData, moveId: string) => {
        return (
            <div className={styles.moveNotationBlock} key={moveId}>
                <div
                    className={cn(
                        styles.figureBlock,
                        `${move.figure.type}-${move.figure.color}`
                    )}
                ></div>
                <span>{getReadableMoveNotation(move)}</span>
            </div>
        );
    }, []);

    return (
        <div className={styles.historyMovesBlock}>
            <div
                className={cn([styles.movesList, 'scrollbar'])}
                ref={movesListRef}
            >
                {groupByTwoMoves(moves).map((movesRow, i) => (
                    <div className={styles.movesListItem} key={i}>
                        <span className={styles.moveNumber}>{i + 1}.</span>
                        {movesRow.map((move, j) =>
                            getMoveNotation(move, `${i}_${j}`)
                        )}
                    </div>
                ))}
            </div>

            <div className={styles.controlsLayout}>
                <div className={styles.controls}>
                    <Tooltip text="Первый ход">
                        <button
                            className={styles.buttonControl}
                            onClick={goToFirstMove}
                        >
                            <DoublePrevPlaySVG color="var(--color-grey-800)" />
                        </button>
                    </Tooltip>

                    <Tooltip text="Предыдущий ход">
                        <button
                            className={styles.buttonControl}
                            onClick={prevMove}
                        >
                            <PrevPlaySVG color="var(--color-grey-800)" />
                        </button>
                    </Tooltip>

                    <Tooltip text="Следующий ход">
                        <button className={styles.buttonControl}>
                            <NextPlaySVG
                                color="var(--color-grey-800)"
                                onClick={nextMove}
                            />
                        </button>
                    </Tooltip>

                    <Tooltip text="Последний ход">
                        <button
                            className={styles.buttonControl}
                            onClick={goToLastMove}
                        >
                            <DoubleNextPlaySVG color="var(--color-grey-800)" />
                        </button>
                    </Tooltip>
                </div>
            </div>
        </div>
    );
};
