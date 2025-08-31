export type RatingsOption = {
    name: string;
    type: string;
};

export const RATING_SELECT_OPTIONS: RatingsOption[] = [
    { name: 'Пуля', type: 'bullet' },
    { name: 'Блиц', type: 'blitz' },
    { name: 'Рапид', type: 'rapid' },
    { name: 'Классика', type: 'classic' },
];
