import { CSSProperties, FC, PropsWithChildren } from 'react';
import styles from './BlockWithInnerShadow.module.css';
import cn from 'classnames';

export interface BlockWithInnerShadowProps {
    className?: string;
    style?: CSSProperties;
}

export const BlockWithInnerShadow: FC<
    PropsWithChildren<BlockWithInnerShadowProps>
> = (props) => {
    const { children, style, className = '' } = props;

    return (
        <div
            style={style}
            className={cn(styles.blockWithInnerShadow, {
                [className]: !!className,
            })}
        >
            {children}
        </div>
    );
};
