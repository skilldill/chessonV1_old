import { CSSProperties, FC } from 'react';
import styles from './Skeleton.module.css';

export interface SkeletonProps {
    style?: Pick<
        CSSProperties,
        | 'width'
        | 'height'
        | 'borderRadius'
        | 'margin'
        | 'marginTop'
        | 'marginRight'
        | 'marginBottom'
        | 'marginLeft'
    >;
}

const defaultStyle = { width: 50, height: 30, borderRadius: 4 };

export const Skeleton: FC<SkeletonProps> = (props) => {
    const { style = defaultStyle } = props;

    return <div className={styles.skeleton} style={style} />;
};
