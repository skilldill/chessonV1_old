export type FigureType =
    | 'pawn'
    | 'bishop'
    | 'knigts'
    | 'rook'
    | 'queen'
    | 'king';
export type FigureColor = 'white' | 'black';

export interface Figure {
    type: FigureType;
    color: FigureColor;
    touched?: boolean;
}

export type CellColor = 'white' | 'black';

export interface Cell {
    figure?: Figure;
    beated?: boolean;
}

export interface ChessBoardConfig {
    cellWhiteBg: string;
    cellBlackBg: string;
    cellSelectedBg: string;
    cellSize: number;
    figures: {
        black: { [figureType: string]: string };
        white: { [figureType: string]: string };
    };
}

export interface MoveNotation {
    move: string;
    figure: Figure;
    stateFEN: string;
}

export type MoveType =
    | 'move'
    | 'beat'
    | 'check'
    | 'double-check'
    | 'mat'
    | 'transform'
    | '0-0'
    | '0-0-0';

export interface MoveData {
    from: number[];
    to: number[];
    figure: Figure;
    type?: MoveType;
    FEN?: string;
}

export type CastlingType = '0-0' | '0-0-0';

export type PawnMoveType = 'first' | 'default' | 'attack';

export interface MoveByPawn {
    pos: number[];
    typeMove: PawnMoveType;
}

export type OnCheckPossible = (
    state: Cell[][],
    figurePos: number[],
    targetPos: number[],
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

export interface BeatedCountsData {
    pawn: number;
    knigts: number;
    bishop: number;
    rook: number;
    queen: number;
}

export type MatchType = 'bullit' | 'blitz' | 'rapids' | 'classic';
