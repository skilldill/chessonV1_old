/**
 * Преобразуте строку в hex (цвет)
 * @param value строкове значение
 */
export const convertStringToHEX = (value: string) => {
    let hash = 0;

    for (let i = 0; i < value.length; i++) {
        hash = value.charCodeAt(i) + ((hash << 5) - hash);
    }

    const color = (hash & 0x00ffffff).toString(16).toUpperCase();
    const hexColor = '#00000'.substring(0, 7 - color.length) + color;

    return hexColor;
};
