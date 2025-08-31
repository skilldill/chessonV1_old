/**
 * Возвращает дату в формате dd.MM.yyyy
 * @param date
 */
export const getLocaledDate = (date: string): string =>
    new Date(date).toLocaleDateString('ru', {});
