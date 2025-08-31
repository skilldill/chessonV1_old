import { CSSProperties, useCallback, useState } from 'react';
import { FC, PropsWithChildren } from 'react';
import styles from './Button.module.css';
import cn from 'classnames';
import { Modal } from '../Modal';

interface ButtonProps {
    className?: string;
    loading?: boolean;
    style?: CSSProperties;
    type?: 'primary' | 'secondary' | 'ghost';
    size?: 's' | 'm';
    fluid?: boolean;
    blink?: boolean;
    confirmText?: string;
    confirmOk?: string;
    confirmCancel?: string;
    icon?: React.ReactNode;

    onClick?: () => void;
}

export const Button: FC<PropsWithChildren<ButtonProps>> = (props) => {
    const {
        children,
        onClick,
        style,
        className = '',
        type = 'primary',
        loading = false,
        size = 'm',
        fluid = false,
        blink = false,
        confirmText,
        confirmOk,
        confirmCancel,
        icon,
    } = props;

    const [showConfirmation, setShowConfirmation] = useState(false);

    const handleClick = useCallback(() => {
        if (!!confirmText && confirmText.length > 0) {
            setShowConfirmation(true);
            return;
        }

        !!onClick && onClick();
    }, [onClick, confirmText]);

    const handleConfirmOk = useCallback(() => {
        !!onClick && onClick();
    }, [onClick]);

    return (
        <>
            <button
                className={cn([styles.Button, styles[type], styles[size]], {
                    [styles.fluid]: fluid,
                    [styles.blink]: blink,
                    [className]: !!className,
                })}
                onClick={handleClick}
                style={style}
                disabled={loading}
            >
                {!!icon && icon}
                {loading ? 'Загрузка...' : children}
            </button>

            <Modal show={showConfirmation}>
                <p className={styles.confirmationText}>{confirmText}</p>

                <div className={styles.confirmationControls}>
                    <Button
                        size="s"
                        type="ghost"
                        onClick={() => setShowConfirmation(false)}
                    >
                        {!!confirmCancel ? confirmCancel : 'Отмена'}
                    </Button>

                    <Button size="s" onClick={handleConfirmOk}>
                        {!!confirmOk ? confirmOk : 'Ок'}
                    </Button>
                </div>
            </Modal>
        </>
    );
};
