import { FC } from 'react';
import styles from './PieChart.module.css';
import cn from 'classnames';

export interface PieChartProps {
    value?: number;
    danger?: boolean;
}

export const PieChart: FC<PieChartProps> = (props) => {
    const { danger, value = 0 } = props;

    return (
        <div
            className={cn([styles.pieChart, styles.default], {
                [styles.danger]: danger,
            })}
            style={{ animationDelay: `-${value}s` }}
        >
            chessone
        </div>
    );
};
