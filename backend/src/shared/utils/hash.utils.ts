import * as bcrypt from 'bcrypt';

/**
 * Создает Hash от пароля
 * @param password Пароль
 */
export const getPasswordHash = async (password: string) => {
    const salt = await bcrypt.genSalt();
    const passwordHash = await bcrypt.hash(password, salt);

    return passwordHash;
};

/**
 * Возвращает true или false в зависимости от результата сравнения пароля и хэша
 * @param password
 * @param passwordHash
 */
export const checkHashPassword = async (
    password: string,
    passwordHash: string,
) => {
    const isMatch = await bcrypt.compare(password, passwordHash);
    return isMatch;
};
