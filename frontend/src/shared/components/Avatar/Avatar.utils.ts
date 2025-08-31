/**
 * Возвращает индекс цвета из файла colors.css для автарок
 * @param name Имя пользователы
 */
export const getColorByName = (name: string) => {
    const nameValue = name.trim().length;
    if (nameValue < 5) {
        return 'var(--color-avatar-1)';
    }

    if (nameValue >= 5 && nameValue < 7) {
        return 'var(--color-avatar-2)';
    }

    if (nameValue >= 7 && nameValue < 10) {
        return 'var(--color-avatar-3)';
    }

    if (nameValue >= 10 && nameValue < 13) {
        return 'var(--color-avatar-4)';
    }

    if (nameValue >= 13 && nameValue < 15) {
        return 'var(--color-avatar-5)';
    }

    if (nameValue >= 15 && nameValue < 17) {
        return 'var(--color-avatar-6)';
    }

    if (nameValue >= 17 && nameValue < 19) {
        return 'var(--color-avatar-7)';
    }

    return 'var(--color-avatar-8)';
};

/**
 * Возвращает индекс цвета из файла colors.css для wallpapper
 * на странице профиля
 * Зависит от цвета который был для аватарки
 * // костыль
 * @param name Имя пользователы
 */
export const getColorForPlayerWallpapper = (name: string) => {
    const colorForAvatar = getColorByName(name);

    if (
        ['var(--color-avatar-1)', 'var(--color-avatar-8)'].includes(
            colorForAvatar
        )
    )
        return 'var(--player-wallpapper-1)';

    if (
        [
            'var(--color-avatar-2)',
            'var(--color-avatar-5)',
            'var(--color-avatar-7)',
        ].includes(colorForAvatar)
    )
        return 'var(--player-wallpapper-2)';

    return 'var(--player-wallpapper-3)';
};
