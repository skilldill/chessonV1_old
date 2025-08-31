import { FC, PropsWithChildren, useCallback, useState } from 'react';
import styles from './Tooltip.module.css';

export type Side = 'top' | 'right' | 'bottom' | 'left';

export type TooltipProps = {
    text: string;
    side?: Side;
    disabled?: boolean;
    correctLeft?: number;
    correctRight?: number;
};

export const Tooltip: FC<PropsWithChildren<TooltipProps>> = (props) => {
    const {
        children,
        text,
        side = 'top',
        disabled = false,
        correctLeft,
        correctRight,
    } = props;
    const [show, setShow] = useState(false);

    const handleMouseEnter = useCallback(() => {
        setShow(true);
    }, []);

    const handleMouseLeave = useCallback(() => {
        setShow(false);
    }, []);

    return (
        <div
            className={styles.tooltipContainer}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {show && (
                <div
                    className={styles.tooltipWrap}
                    style={{
                        paddingLeft: !!correctLeft ? correctLeft : undefined,
                        paddingRight: !!correctRight ? correctRight : undefined,
                    }}
                >
                    <div className={styles.tooltip}>
                        <p>{text}</p>
                        <div className={styles.tooltipArrow}></div>
                    </div>
                </div>
            )}
            {children}
        </div>
    );
};
