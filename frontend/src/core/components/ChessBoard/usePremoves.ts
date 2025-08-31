import { Cell, Figure, MoveData } from 'models';
import { useCallback, useEffect, useState } from 'react';
import { JSGameService } from 'core/services';
import { checkPositionsHas } from './ChessBoard.utils';

type UsePremoveProps = (
    fnMoveFigure: (from: number[], to: number[], figure: Figure) => void,
    reverse: boolean
) => {
    premoves: MoveData[];

    addPremove: (from: number[], to: number[], figure: Figure) => void;
    clearPremoves: () => void;
    updatePremovesState: (
        state: Cell[][],
        linesWithCheck: number[][][]
    ) => void;
};

export const usePremoves: UsePremoveProps = (fnMoveFigure, reverse) => {
    const [premoves, setPremoves] = useState<MoveData[]>([]);
    const [gameState, setGameState] = useState<{
        state: Cell[][];
        linesWithCheck: number[][][];
    }>();

    const addPremove = useCallback(
        (from: number[], to: number[], figure: Figure) => {
            setPremoves((values) => [...values, { from, to, figure }]);
        },
        []
    );

    const clearPremoves = useCallback(() => {
        setPremoves([]);
    }, []);

    const updatePremovesState = useCallback(
        (state: Cell[][], linesWithCheck: number[][][]) => {
            setGameState({ state, linesWithCheck });
        },
        []
    );

    useEffect(() => {
        if (!!gameState) {
            setPremoves((values) => {
                if (values.length === 0) return [];

                const [premove, ...nextPremoves] = values;

                const possibleMoves = JSGameService.getNextMoves(
                    gameState.state,
                    premove.from,
                    gameState.linesWithCheck,
                    reverse
                );

                if (checkPositionsHas(possibleMoves, premove.from)) {
                    fnMoveFigure(premove.from, premove.to, premove.figure);
                } else {
                    clearPremoves();
                }

                return nextPremoves;
            });
        }
    }, [gameState, fnMoveFigure, clearPremoves, reverse]);

    return { premoves, addPremove, clearPremoves, updatePremovesState };
};
