export type FeedbackCreateDto = {
    nickname: string;
    content: string;
};

export type ComplaintCreateDto = {
    fromNickname: string;
    toNickname: string;
    reason: string;
};
