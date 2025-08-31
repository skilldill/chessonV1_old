export const MAP_MATCH_TYPE = {
    bullit: 'Пуля',
    blitz: 'Блиц',
    rapid: 'Рапид',
    classic: 'Классика',
};

export const ROOM_CREATE_CONFIGS = [
    [
        { time: 60, timeAdd: 0 },
        { time: 60, timeAdd: 1 },
        { time: 120, timeAdd: 1 },
    ],

    [
        { time: 180, timeAdd: 0 },
        { time: 180, timeAdd: 3 },
        { time: 300, timeAdd: 3 },
    ],

    [
        { time: 600, timeAdd: 0 },
        { time: 600, timeAdd: 5 },
        { time: 900, timeAdd: 5 },
    ],

    [
        { time: 1800, timeAdd: 0 },
        { time: 1800, timeAdd: 15 },
        { time: 3600, timeAdd: 0 },
    ],
];
