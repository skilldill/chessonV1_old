import { RatingListDto, RatingValue } from 'core/api/PlayersApiService';
import { getLocaledDate } from 'shared/utils';

/**
 * Вовзвращает текущий (последний) рейтинг
 */
export const getCurrentRating = (ratings: RatingValue[]) => {
    return ratings[ratings.length - 1];
};

/**
 * Вовзвращает найбольший рейтинг
 */
export const getMaxRating = (ratings: RatingValue[]) => {
    const preparedRating = [...ratings];
    const sortedRatings = preparedRating.sort((prev, next) => {
        if (next.value > prev.value) return 1;
        return -1;
    });

    return sortedRatings[0];
};

/**
 * Возвращает рейтинг для отрисовки на графике
 */
export const mapRatingsForChart = (
    ratings: RatingValue[]
): (RatingValue & { renderDate: string })[] => {
    return ratings.map((rating, i) => ({
        date:
            i === 0 || i === ratings.length - 1
                ? getLocaledDate(rating.date)
                : '',
        renderDate: getLocaledDate(rating.date),
        value: rating.value,
        ratingType: rating.ratingType,
    }));
};

/**
 * Возвращает наибольший рейтинг из листа рейтингов
 * @param ratings список рейтингов
 */
export const getHighRating = (ratings: RatingListDto) => {
    const { bullet, blitz, rapid, classic } = ratings;
    const sortedRating = [bullet, blitz, rapid, classic].sort((prev, next) => {
        if (prev.current > next.current) return -1;

        return 1;
    });

    return sortedRating[0];
};
