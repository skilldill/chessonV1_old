import {
    PlayerDto,
    PlayerListDto,
    RatingDto,
    RatingListDto,
    RatingValue,
    RatingWithDiffDto,
} from './dto';
import { FriendsManipulationDto } from './dto/friendsManipulation.dto';
import { PlayerModel, RatingTypeNames } from './players.types';

export const getFullName = (player: PlayerModel): string => {
    if (!!player.lastName) return `${player.firstName} ${player.lastName}`;

    return player.firstName;
};

/**
 * Создает рейтинг для записи в базу при создании игрока
 */
export const getStartRating = (ratingType: RatingTypeNames, value = 1000) => {
    const rating = {
        ratingType,
        value,
        date: new Date().toDateString(),
    };

    return rating;
};

export const mapRatingsForPlayerDto = ({
    value,
    ratingType,
    date,
    _id,
}: RatingValue & { _id: string }) => ({
    id: _id,
    value,
    ratingType,
    date,
});

/**
 * Возвращает собранного пользователя
 * @param playerData данные, которые получились при создании пользователя
 * @param ratingData данные рейтинга
 */
export const getPlayerDto = (
    playerData: any,
    ratingData: any,
    isCurrent = false,
): PlayerDto & { isSuperuser?: boolean } => {
    const {
        _id,
        firstname,
        lastname,
        nickname,
        email,
        status,
        country,
        created,
        isSuperuser,
    } = playerData;
    const { bullet, blitz, rapid, classic } = ratingData;

    const playerDto: PlayerDto = {
        id: _id,
        firstname,
        lastname,
        nickname,
        email,
        status,
        country,
        created,
        rating: {
            bullet: bullet.map(mapRatingsForPlayerDto),
            blitz: blitz.map(mapRatingsForPlayerDto),
            rapid: rapid.map(mapRatingsForPlayerDto),
            classic: classic.map(mapRatingsForPlayerDto),
        },
    };

    if (isCurrent) return { ...playerDto, isSuperuser: isSuperuser };

    return playerDto;
};

/**
 * Расчитывает актуальный рейтинг и разницу
 * @param rating
 */
export const getRatingWithDiff = (
    ratings: RatingValue[],
): RatingWithDiffDto => {
    const copiedRatings = [...ratings];

    if (ratings.length > 1) {
        const lastRating = copiedRatings.pop();
        const preLastRating = copiedRatings.pop();

        return {
            current: parseInt(lastRating.value),
            diff: parseInt(lastRating.value) - parseInt(preLastRating.value),
            // TODO: 30 вынести в константу после того как появится расчет рейтинга
            calibrated: ratings.length > 30, // использовать ratings, a не copiedRatings, так как мутировали copiedRatings
        };
    }

    return {
        current: parseInt(ratings[0].value),
        diff: 0,
        calibrated: false,
    };
};

/**
 * Подготавливает рейтинги для отображения в списке игроков
 * @param ratingDto карта всех рейтингов
 */
export const getRatingsForListDto = (ratingDto: RatingDto): RatingListDto => {
    const { bullet, blitz, rapid, classic } = ratingDto;

    return {
        bullet: getRatingWithDiff(bullet),
        blitz: getRatingWithDiff(blitz),
        rapid: getRatingWithDiff(rapid),
        classic: getRatingWithDiff(classic),
    };
};

/**
 * Возвращает данные пользователей для отображения в списках
 * @param players Данные пользователей из базы
 */
export const getPlayersListDto = (players: any[]): PlayerListDto[] => {
    return players.map((player) => {
        const { _id, firstname, lastname, nickname, rating, email, country } =
            player;

        return {
            id: _id,
            firstname,
            lastname,
            nickname,
            email,
            country,
            rating: getRatingsForListDto(rating[0]),
        };
    });
};

/**
 * Создает объект для инвайта в вайт или апрув лист друзей
 * @param nickname никнейм друга
 */
export const createFriendInvite = (nickname: string) => ({
    nickname,
    date: new Date().toDateString(),
});

/**
 * Создает объект для управления приглашениями/ожиданиями в друзья
 */
export const createBaseFriendsManipulation = (
    nickname: string,
    firstApproveNickname: string = '',
    firstWaitNickname: string = '',
): FriendsManipulationDto => {
    return {
        nickname,
        approveList:
            firstApproveNickname.length > 0
                ? [createFriendInvite(firstApproveNickname)]
                : [],
        waitList:
            firstWaitNickname.length > 0
                ? [createFriendInvite(firstWaitNickname)]
                : [],
    };
};
