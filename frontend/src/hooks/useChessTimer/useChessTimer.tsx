import { FigureColor } from 'models';
import { RoomTimeConfig } from 'models/Room.models';
import { useEffect, useRef, useState } from 'react';
import { setAccurateTimer } from './useChessTimer.utils';

interface UseChessTimerProps {
    onEnd: (color: FigureColor) => void;
    color?: FigureColor;
}

export const useChessTimer = (props: UseChessTimerProps) => {
    const { color, onEnd } = props;

    const [whiteTime, setWhiteTime] = useState(0);
    const [blackTime, setBlackTime] = useState(0);
    const [clearAccurateTimer, setClearAccurateTimer] = useState<() => void>();
    const [winColor, setWinColor] = useState<FigureColor>();

    const colorTimer = useRef<FigureColor | undefined>('white');

    useEffect(() => {
        if (!!winColor) {
            onEnd(winColor);
        }
    }, [winColor, onEnd]);

    useEffect(() => {
        if (!!color) colorTimer.current = color;
    }, [color]);

    /**
     * Задает начальное время для таймеров
     */
    const setInitialTimerConfig = (config: RoomTimeConfig) => {
        setWhiteTime(config.whiteTime);
        setBlackTime(config.blackTime);
    };

    const startWhite = () => {
        colorTimer.current = 'white';
    };

    const startBlack = () => {
        colorTimer.current = 'black';
    };

    const stopAll = () => {
        if (!!colorTimer.current) {
            setWinColor(colorTimer.current);
        }

        colorTimer.current = undefined;
    };

    const handleInterval = () => {
        if (colorTimer.current === 'white') {
            setWhiteTime((prevWhiteTime) => {
                const time = prevWhiteTime - 1;

                if (time === 0) {
                    stopAll();
                }

                return time;
            });
        }

        if (colorTimer.current === 'black') {
            setBlackTime((prevBlackTime) => {
                const time = prevBlackTime - 1;

                if (time === 0) {
                    stopAll();
                }

                return time;
            });
        }

        if (!colorTimer.current) {
            setWhiteTime((value) => value);
            setBlackTime((value) => value);
        }
    };

    const startAccurateTimer = () => {
        const clearTimer = setAccurateTimer(handleInterval);
        setClearAccurateTimer(clearTimer);
    };

    const stopAccurateTimer = () => {
        stopAll();
        clearAccurateTimer?.();
    };

    return {
        startWhite,
        startBlack,
        whiteTime,
        blackTime,
        setInitialTimerConfig,
        startAccurateTimer,
        stopAccurateTimer,
        currentColorTimer: colorTimer.current,
    };
};
