import { FC, PropsWithChildren } from 'react';
import styles from './BlockWithShadow.module.css';
import cn from 'classnames';

export interface BlockWithShadowProps {
    className?: string;
    title?: string;
}

export const BlockWithShadow: FC<PropsWithChildren<BlockWithShadowProps>> = (
    props
) => {
    const { children, title, className = '' } = props;

    return (
        <div
            className={cn(styles.blockWithShadow, {
                [className]: className.length > 0,
            })}
        >
            {!!title && <p className={styles.blockTitle}>{title}</p>}
            {children}
        </div>
    );
};
