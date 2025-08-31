export type ValidateAuthField = {
    cause: string;
};

/**
 * Используется для возвращения ответа
 * функции проверки безопасности пароля
 */
export type ValidatePasswordAnswer = {
    securePassword: boolean;
} & ValidateAuthField;
