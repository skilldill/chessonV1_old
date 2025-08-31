/**
 * Возвращает дату в формате dd.MM.yyyy
 * @param date
 */
export const getLocaledDate = (date: string): string =>
    new Date(date).toLocaleDateString('ru', {});

/**
 * Возвращает разницу между двумя датами в днях
 * @param firstDate начальная дата
 * @param nextDate конечая дата
 */
export const getDatesDiffInDays = (firstDate: Date, secondsDate: Date) => {
    const datesDiff = firstDate.getTime() - secondsDate.getTime();
    const totalDays = Math.ceil(datesDiff / (1000 * 3600 * 24));
    return totalDays;
};
