import { Figure } from './Figures.models';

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
    timeWhite?: number;
    timeBlack?: number;
}

export interface BeatedCountsData {
    pawn: number;
    knigts: number;
    bishop: number;
    rook: number;
    queen: number;
}

export type CastlingType = '0-0' | '0-0-0';
