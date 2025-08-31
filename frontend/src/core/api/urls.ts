export const API_URLS = {
    base: '',

    // AUTH_API
    login: '/api_v1/auth/login/',
    registration: '/api_v1/auth/registration',
    logout: '/api_v1/auth/logout',
    startRecoveryPassword: '/api_v1/auth/start_recovery_password',
    checkExistRecoveryPasswordToken:
        '/api_v1/auth/check_exist_recovery_password_token',
    recoveryPassword: '/api_v1/auth/recovery_password',

    // ROOMS API
    rooms: '/api_v1/rooms/',
    roomsSse: '/api_v1/rooms/sse/',
    newMove: '/api_v1/rooms/move/',
    regInRoom: '/api_v1/rooms/reg_in_room/',
    createRoom: '/api_v1/rooms/create',
    randomRoom: '/api_v1/rooms/random',
    cancelRandomRoom: '/api_v1/rooms/cancel_random',
    randomRoomWithRatings: '/api_v1/rooms/random_with_ratings',
    cancelRandomRoomWithRatings: '/api_v1/rooms/cancel_random_with_ratings',
    offerDraw: '/api_v1/rooms/offer_draw/',
    acceptDraw: '/api_v1/rooms/accept_draw/',
    surrender: '/api_v1/rooms/surrender/',
    offerRematch: '/api_v1/rooms/offer_rematch/',
    acceptRematch: '/api_v1/rooms/accept_rematch/',
    sendChatMessage: '/api_v1/rooms/send_message/',

    // PLAYERS API
    players: '/api_v1/players/',
    currentPlayer: '/api_v1/players/current',
    depricated_getFriendsListForApproves:
        '/api_v1/players/friends_approve_list',
    getFriendsListForApproves: '/api_v1/players/friends_in_approve_list',
    bestPlayers: '/api_v1/players/best/',
    playerFriends: '/api_v1/players/friends/',
    checkExistEmail: '/api_v1/players/check_exist_email/',
    checkInFriends: '/api_v1/players/check_in_friends/',
    checkFriendInWaitList: '/api_v1/players/check_friend_in_wait_list/',
    inviteToFriends: '/api_v1/players/invite_to_friends/',
    removeInviteToFriends: '/api_v1/players/remove_invite_to_friends',
    removeApproveToFriends: '/api_v1/players/remove_approve_to_friends',
    removeFriend: '/api_v1/players/remove_friend',
    subscribeToNotification: '/api_v1/players/notification/',
    offerNewGame: '/api_v1/players/offer_new_game',

    // GAMES API
    lastGames: '/api_v1/games/last_games',
    game: '/api_v1/games/game/',
    playerGames: '/api_v1/games/player_games/',

    // CHATS API
    chats: '/api_v1/chats',
    getChat: '/api_v1/chats/chat/',
    sendMessage: '/api_v1/chats/chat/send_message',

    // INVITES API
    invites: '/api_v1/invites',
    createInvite: '/api_v1/invites/create',
    checkExistInvite: '/api_v1/invites/check_exist/',

    // FEEDBACK API
    feedback: '/api_v1/feedback',
    complaint: '/api_v1/feedback/complaint',
};
