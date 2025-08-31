/**
 * Функция для запуска точного таймера
 * @param callback функция обратного вызова
 * @param interval интервал в миллисекундах
 */
export const setAccurateTimer = (
    callback: () => void,
    interval = 1000 // ms
) => {
    let expected = Date.now() + interval;
    let stopTimer = false;
    const timeouts: NodeJS.Timeout[] = [];

    const step = () => {
        var dt = Date.now() - expected; // the drift (positive for overshooting)
        if (dt > interval) {
            // something really bad happened. Maybe the browser (tab) was inactive?
            // possibly special handling to avoid futile "catch up" run
        }
        if (stopTimer) return;

        callback();
        expected += interval;

        const timeout = setTimeout(step, Math.max(0, interval - dt)); // take into account drift
        timeouts.push(timeout);
    };

    try {
        setTimeout(step, interval);
    } catch (error) {
        console.error(error);
    }

    return () => {
        timeouts.forEach((item) => {
            stopTimer = true;
            clearTimeout(item);
        });
    };
};
