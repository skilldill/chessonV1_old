import { FC, PropsWithChildren, useCallback } from 'react';
import styles from './MobileLayout.module.css';
import cn from 'classnames';
import { CSSProperties } from 'react';

export interface MobileLayoutProps {
    header?: React.ReactNode;
    side?: React.ReactNode;
    showSide?: boolean;
    showHeader?: boolean;
    headerStyle?: CSSProperties;
    headerClassName?: string;

    onClickBackdrop?: () => void;
}

export const MAX_MOBILE_WIDTH = 1100;
export const IS_MOBILE_WIDTH = window.innerWidth < MAX_MOBILE_WIDTH;

export const MobileLayout: FC<PropsWithChildren<MobileLayoutProps>> = (
    props
) => {
    const {
        children,
        header,
        side,
        showSide,
        headerStyle,
        showHeader = true,
        headerClassName = '',
        onClickBackdrop,
    } = props;

    const handleClickBackdrop = useCallback(() => {
        onClickBackdrop && onClickBackdrop();
    }, [onClickBackdrop]);

    if (!IS_MOBILE_WIDTH) return <>{children}</>;

    return (
        <div className={styles.mobileLayout}>
            {showHeader && (
                <div className={styles.header}>
                    <div
                        style={headerStyle}
                        className={cn([styles.headerContent, headerClassName])}
                    >
                        {header}
                    </div>
                </div>
            )}

            <div
                onClick={handleClickBackdrop}
                className={cn(styles.sideLayout, {
                    [styles.sideLayoutOpen]: showSide,
                })}
            >
                {side}
            </div>

            {children}
        </div>
    );
};
