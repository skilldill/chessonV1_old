import {
    Cell,
    ChessBoardConfig,
    FigureColor,
    MoveData,
    GameResult,
} from 'models';

export interface ChessBoardProps {
    cells: Cell[][];
    config: ChessBoardConfig;

    watchMode?: boolean;
    externalCurrentColor?: FigureColor;
    reverse?: boolean;
    playerColor?: FigureColor;
    zoom?: number;
    externalMoveVector?: number[][];

    onChange: (state: Cell[][], moveData: MoveData) => void;
    onEnd: (result: GameResult) => void;
}
