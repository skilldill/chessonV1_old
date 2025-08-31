import { FC, useCallback, CSSProperties } from 'react';
import styles from './QuestionCircleFilledSVG.module.css';

interface QuestionCircleFilledSVGProps {
    width?: number;
    height?: number;
    color?: string;
    className?: string;
    style?: CSSProperties;
    onClick?: () => void;
    onMouseDown?: () => void;
    onMouseUp?: () => void;
}

export const QuestionCircleFilledSVG: FC<QuestionCircleFilledSVGProps> = (
    props
) => {
    const {
        onClick,
        onMouseDown,
        onMouseUp,
        width = 24,
        height = 24,
        color = '#e0e0e0',
        className = '',
        style = {},
    } = props;

    const handleClick = useCallback(() => {
        !!onClick && onClick();
    }, [onClick]);

    const handleMouseDown = useCallback(() => {
        !!onMouseDown && onMouseDown();
    }, [onMouseDown]);

    const handleMouseUp = useCallback(() => {
        !!onMouseUp && onMouseUp();
    }, [onMouseUp]);

    return (
        <div
            className={styles.icon + ' ' + className}
            style={{
                ...style,
                width: width + 'px',
                height: height + 'px',
                backgroundColor: color,
            }}
            onClick={handleClick}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
        />
    );
};
