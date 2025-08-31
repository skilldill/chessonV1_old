export enum ROOM_REQUEST_TYPE_NAMES {
    newMove = 'new_move',
    startGame = 'request_start_game',
    surrender = 'surrender',
    gameEnd = 'game_end',
    chatNewMessage = 'chat_new_message',
    gameHistory = 'game_history',
    rematch = 'request_new_game',
    acceptRematch = 'accept_new_game',
}

export enum ROOM_RESPONSE_TYPE_NAMES {
    newMove = 'new_move',
    joinRoom = 'join_room',
    leaveRoom = 'leave_room',
    startGame = 'game_start',
    gameEnd = 'game_end',
    chatNewMessage = 'chat_new_message',
    gameHistory = 'game_history',
    rematch = 'request_new_game',
}

export interface RoomTimeConfig {
    whiteTime: number;
    blackTime: number;
    timeAdd: number;
    time: number;
}

export interface RoomModel {
    id: number;
    name: string;
}
