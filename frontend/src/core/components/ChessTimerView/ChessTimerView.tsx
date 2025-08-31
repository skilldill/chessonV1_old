import { FC, useMemo } from 'react';
import styles from './ChessTimerView.module.css';
import { getClockTime } from './ChessTimerView.utils';
import cn from 'classnames';
import { TimerAnimatedSVG, TimerSVG } from 'shared/icons';

interface ChessTimerViewProps {
    initSeconds: number;
    seconds: number;
    active?: boolean;
}

export const ChessTimerView: FC<ChessTimerViewProps> = (props) => {
    const { seconds, initSeconds, active } = props;

    const [minutesStr, secondsStr] = useMemo(
        () => getClockTime(seconds),
        [seconds]
    );

    const timeInPercent = useMemo(
        () => seconds / (initSeconds / 100),
        [seconds, initSeconds]
    );
    const isDangerTime = useMemo(() => timeInPercent < 20, [timeInPercent]);
    const timerIconColor = useMemo(
        () => (isDangerTime ? '#E95B5C' : '#55A57B'),
        [isDangerTime]
    );

    return (
        <div
            className={cn(styles.chessTimerView, {
                [styles.danger]: isDangerTime,
            })}
        >
            <div className={styles.timerIcon}>
                {active && timeInPercent > 0 ? (
                    <TimerAnimatedSVG color={timerIconColor} />
                ) : (
                    <TimerSVG color={timerIconColor} />
                )}
            </div>

            <div className={styles.timerValue}>
                <span className={styles.timerUnit}>{minutesStr}</span>
                <span className={styles.timerSeparate}>:</span>
                <span className={styles.timerUnit}>{secondsStr}</span>
            </div>
        </div>
    );
};
