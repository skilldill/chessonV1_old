/**
 * Возвращает зум для размера доски в зависимости от
 * размера экрана
 */
export const getChessBoardZoom = () => {
    const width = window.innerWidth;

    if (width >= 1650) {
        // Значение взято из дизайна
        // чтобы при такой ширине экрана получился
        // размер доски 732px без учета врапера доски
        return 1.14375;
    }

    if (width > 1300 && width < 1650) {
        return 0.9;
    }

    if (width > 930 && width < 1300) {
        return 0.8;
    }

    if (width > 600 && width < 930) {
        return 0.7;
    }

    if (width > 400 && width < 600) {
        return 0.5;
    }

    if (width > 300 && width < 400) {
        return 0.4;
    }

    return 1;
};
