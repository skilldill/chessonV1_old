import { GameResult } from 'models';
import { getMatchTypeByTime, getMinutesBySeconds } from './time.utils';
import { TimeConfig } from 'core/api';

export const getMatchInfoTitle = (config: TimeConfig) => {
    // TODO: убрать "дружеская" и получить ти матча по факту · Дружеская
    return `${getMinutesBySeconds(config.time)}+${
        config.timeAdd
    } · ${getMatchTypeByTime(config.time)}`;
};

/**
 * Возвращает читаемый результат игры
 */
export const getResultContent = (result: GameResult) => {
    switch (result.resultType) {
        case 'mat':
            return `Объявлен мат. Победили ${
                result!.winColor === 'white' ? 'белые' : 'черные'
            }`;

        case 'surrender':
            return `Победили ${
                result!.winColor === 'white' ? 'черные' : 'белые'
            }. \n
                 ${result!.winColor === 'white' ? 'Белые' : 'черные'} сдались`;

        case 'draw':
        case 'pat':
            return 'Ничья';

        case 'timeout':
            return `У ${
                result!.winColor === 'white' ? 'черных' : 'белых'
            } закончилось время. \n
                Победа ${result!.winColor === 'white' ? 'белых' : 'черных'}`;

        default:
            return '';
    }
};
