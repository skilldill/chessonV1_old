export type FriendsManipulationDto = {
    nickname: string;
    approveList: { nickname: string; date: string }[];
    waitList: { nickname: string; date: string }[];
};
