import { Cell } from './ChessBoard.models';
import { FigureColor } from './Figures.models';

export type PawnMoveType = 'first' | 'default' | 'attack';

export interface MoveByPawn {
    pos: number[];
    typeMove: PawnMoveType;
}

export type OnCheckPossible = (
    state: Cell[][],
    figurePos: number[],
    targetPos: number[]
) => boolean;

export type MoveDirection =
    | 'top'
    | 'right'
    | 'bottom'
    | 'left'
    | 'top-right'
    | 'bottom-right'
    | 'bottom-left'
    | 'top-left';

export type GameResultType =
    | 'mat'
    | 'pat'
    | 'draw'
    | 'timeout'
    | 'surrender'
    | undefined;

export interface GameResult {
    resultType: GameResultType;
    winColor?: FigureColor; // Если "Пат" или "Ничья" то нет цвета - победителя
}

export type MatchType = 'bullit' | 'blitz' | 'rapids' | 'classic';
