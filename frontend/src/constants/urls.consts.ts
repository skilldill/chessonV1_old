import { MenuItem } from 'models/Navigation.models';

export const ROUTE_NAMES = {
    base: process.env.REACT_APP_BASE_ROUTE || '/',
    authorization: '/authorization/:formName',

    // GAME
    game: '/game/:gameId',
    room: '/room/:roomId',
    chat: '/chat/:withPlayerId',

    // TOURMENTS
    tourment: '/tourment/:id',
    tourments: '/tourments',
    tourmentCreate: '/tourment_create',

    // PLAYERS
    players: '/players',
    player: '/@/:nickname',

    // OTHER
    news: '/news',
    settings: '/settings',

    // TOOLS
    boardBuilder: '/board_builder',
    embed: '/embed',

    about: '/about',
    feedback: '/feedback',

    policy: '/policy',
    notFound: '/404',

    admin: '/karelia',
};

export const MENU_ITEMS: MenuItem[] = [
    {
        name: 'Главная',
        path: ROUTE_NAMES.base,
    },

    {
        name: 'Игроки',
        path: ROUTE_NAMES.players,
    },

    {
        name: 'Новости',
        path: ROUTE_NAMES.news,
    },

    {
        name: 'Инструменты',
        children: [
            {
                name: 'Конструктор партии',
                path: ROUTE_NAMES.boardBuilder,
            },
        ],
    },

    {
        name: 'О нас',
        path: ROUTE_NAMES.about,
    },
];

export const MOBILE_MENU_ITEMS: MenuItem[] = [
    {
        name: 'Игроки',
        path: ROUTE_NAMES.players,
    },

    {
        name: 'Турниры',
        path: ROUTE_NAMES.tourments,
    },

    {
        name: 'Новости',
        path: ROUTE_NAMES.news,
    },

    {
        name: 'О нас',
        path: ROUTE_NAMES.about,
    },
];

export const EXTERNAL_LINKS = {
    policy: 'https://policy.chesson.ru',
    telegram: 'https://t.me/ChessOneRu',
    help: 'mailto: chessonru@yandex.ru',
};
