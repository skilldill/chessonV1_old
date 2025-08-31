import { MAP_MATCH_TYPE } from 'constants/time.consts';

/**
 * Возвращает название игры в зависимости от времени
 * @param time Время в секундах
 */
export const getMatchTypeByTime = (time: number) => {
    if (time < 130) {
        return MAP_MATCH_TYPE.bullit;
    }

    if (time < 600) {
        return MAP_MATCH_TYPE.blitz;
    }

    if (time < 1800) {
        return MAP_MATCH_TYPE.rapid;
    }

    return MAP_MATCH_TYPE.classic;
};

/**
 * Возвращает количество минут без остатка
 * @param seconds секунды
 */
export const getMinutesBySeconds = (seconds: number) => {
    return Math.floor(seconds / 60);
};

/**
 * Возвращает количество миллисекунд
 * @param seconds секунды
 */
export const getMillisecondsBySeconds = (seconds: number) => {
    return seconds * 1000;
};

export const getMinutesWithSecondsFromSeconds = (seconds: number) => {
    if (seconds < 60) return `${seconds}c`;

    const minutes = Math.floor(seconds / 60);
    const lastSeconds = seconds % 60;

    return `${minutes}мин ${lastSeconds}с`;
};
