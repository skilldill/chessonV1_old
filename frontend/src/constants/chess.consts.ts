import { Figure } from 'models';

export const LETTERS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export const FIGURES_LATTERS_NOTATIONS = {
    white: {
        pawn: 'P',
        knigts: 'N',
        bishop: 'B',
        rook: 'R',
        queen: 'Q',
        king: 'K',
    },

    black: {
        pawn: 'p',
        knigts: 'n',
        bishop: 'b',
        rook: 'r',
        queen: 'q',
        king: 'k',
    },
};

export const LETTER_TO_FIGURE_MAP: { [key: string]: Figure } = {
    P: { type: 'pawn', color: 'white' },
    N: { type: 'knigts', color: 'white' },
    B: { type: 'bishop', color: 'white' },
    R: { type: 'rook', color: 'white' },
    Q: { type: 'queen', color: 'white' },
    K: { type: 'king', color: 'white' },

    p: { type: 'pawn', color: 'black' },
    n: { type: 'knigts', color: 'black' },
    b: { type: 'bishop', color: 'black' },
    r: { type: 'rook', color: 'black' },
    q: { type: 'queen', color: 'black' },
    k: { type: 'king', color: 'black' },
};

export const ALL_FIGURES: Figure[] = [
    { type: 'pawn', color: 'white' },
    { type: 'knigts', color: 'white' },
    { type: 'bishop', color: 'white' },
    { type: 'rook', color: 'white' },
    { type: 'queen', color: 'white' },
    { type: 'king', color: 'white' },

    { type: 'pawn', color: 'black' },
    { type: 'knigts', color: 'black' },
    { type: 'bishop', color: 'black' },
    { type: 'rook', color: 'black' },
    { type: 'queen', color: 'black' },
    { type: 'king', color: 'black' },
];
