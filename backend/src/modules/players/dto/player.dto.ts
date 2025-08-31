import { RatingDto, RatingListDto } from './rating.dto';

export type CreatePlayerDto = {
    firstname: string;
    lastname: string;
    nickname: string;
    email: string;
    password: string;
};

export type PlayerDto = {
    id: string;
    firstname: string;
    lastname: string;
    nickname: string;
    email: string;
    status: string;
    country: string;
    created: string;
    rating: RatingDto;
};

export type PlayerListDto = {
    id: string;
    firstname: string;
    lastname: string;
    nickname: string;
    email: string;
    country: string;
    rating: RatingListDto;
};

export type StartRecoveryPasswordDto = {
    email: string;
};

export type RecoveryPasswordDto = {
    token: string;
    password: string;
};
