// Минимальное количество партий, которое нужно сыграть для калибровки рейтинга
export const ETALON_GAMES_COUNT = 30;
export const ETALON_RATING = 2400;
export const CALIBRATING_GAMES_COUNT = 10;
export const START_K_FACTOR = 400;

/**
 * Возвращает K-фактор в зависиомсти от рейтинга и сыгранных партий
 * @param ratingValue
 * @param gamesCount
 * @returns
 */
const getKFactorByCurrentRating = (ratingValue: number, gamesCount: number) => {
    if (gamesCount < CALIBRATING_GAMES_COUNT)
        return START_K_FACTOR - CALIBRATING_GAMES_COUNT * (gamesCount - 1);

    if (ratingValue >= ETALON_RATING) return 10;

    if (gamesCount < ETALON_GAMES_COUNT && ratingValue < ETALON_RATING)
        return 40;

    if (ratingValue < ETALON_RATING) return 20;

    return 20;
};

/**
 * Считает ожидаемое количество очков за игру
 */
export const calcScoresForGame = (
    playerRating: number,
    opponentRating: number,
) => {
    const powValue = (opponentRating - playerRating) / 400;
    const result = 1 / (1 + Math.pow(10, powValue));

    return result;
};

/**
 * Функция для получения расчитанного рейтинга по Эло
 */
export const calcRating = (
    playerRating: number,
    playerGamesCount: number,
    opponentRating: number,
    resultScore: number, // 0 | 1 | 0.5
) => {
    // Пока пользователь не откалибровал рейтинг, ничья не будет отнимать/прибавлять
    // рейтинг
    if (playerGamesCount < CALIBRATING_GAMES_COUNT && resultScore === 0.5)
        return playerRating;

    const KFactor = getKFactorByCurrentRating(playerRating, playerGamesCount);
    const scoresForGame = calcScoresForGame(playerRating, opponentRating);
    const resultRating = playerRating + KFactor * (resultScore - scoresForGame);
    return resultRating;
};
