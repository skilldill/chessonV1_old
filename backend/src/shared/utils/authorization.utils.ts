import { ValidatePasswordAnswer, ValidateAuthField } from '../models';

export const EMAIL_REGEX = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
export const SPECIAL_SYMBOLS_REGEX = /[^a-zA-Z0-9 ]/g;

/**
 * Проверяет на корректность введенный еmail
 */
export const validateEmail = (email: string) => {
    if (email.length < 4) return false;

    return EMAIL_REGEX.test(email);
};

/**
 * Проверяет на надежность пароль
 * @returns вернет объект, который может содержать почему некорректен пароль
 */
export const validatePassword = (password: string): ValidatePasswordAnswer => {
    if (password.length < 6)
        return { securePassword: false, cause: 'Слишком короткий пароль' };

    if (new Set(password.split('')).size === 1) {
        return {
            securePassword: false,
            cause: 'Пароль не может состоять из одинаковых символов',
        };
    }

    // TODO дополнить другими валидациями

    return { securePassword: true, cause: '' };
};

/**
 * Проверяет на корректность nickname
 */
export const validateNickname = (nickname: string): ValidateAuthField => {
    if (nickname.length < 5)
        return { cause: 'Никнейм должен содержать пять или больше символов' };

    if (SPECIAL_SYMBOLS_REGEX.test(nickname))
        return {
            cause: 'Никнейм может состоять только из латинских букв и цифр',
        };

    return { cause: '' };
};

/**
 * Возвращает JWT токен и authorization заголовка
 * @param headers заголовки запроса
 */
export const parseAuthorizationHeader = (headers: any): string | undefined => {
    const [type, token] = headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
};
