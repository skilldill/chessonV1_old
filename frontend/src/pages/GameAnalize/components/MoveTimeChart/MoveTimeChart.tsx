import { FC } from 'react';
import styles from './MoveTimeChart.module.css';
import { MoveData } from 'models';
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    ReferenceLine,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';
import { getTimeForMoveChartData } from './MoveTimeChart.utils';
import { getMinutesWithSecondsFromSeconds } from 'utils/time.utils';

export interface MoveTimeChartProps {
    moves: MoveData[];
    onClick: (index: number) => void;
}

const TooltipPanel = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className={styles.tooltipPanel}>
                <p className="label">{`Вермя за ход: ${getMinutesWithSecondsFromSeconds(
                    Math.abs(payload[0].value)
                )}`}</p>
            </div>
        );
    }

    return null;
};

export const MoveTimeChart: FC<MoveTimeChartProps> = (props) => {
    const { moves, onClick } = props;

    return (
        <div className={styles.moveTimeChart}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    margin={{ top: 10, left: 0, right: 10, bottom: 0 }}
                    data={getTimeForMoveChartData(moves)}
                >
                    <CartesianGrid vertical={false} strokeOpacity={0.4} />
                    <YAxis
                        axisLine={false}
                        tickFormatter={(value) => Math.abs(value).toString()}
                        width={10}
                        fontSize={10}
                        fontWeight={600}
                        tickLine={false}
                        tick={{ dx: 15, dy: -6 }}
                    />
                    <Tooltip content={<TooltipPanel />} />
                    <ReferenceLine y={0} stroke="#000" />
                    <Bar
                        stackId="a"
                        dataKey="time"
                        onClick={(_, index) => onClick(index)}
                    >
                        {getTimeForMoveChartData(moves).map(({ time }) => (
                            <Cell
                                fill={
                                    time > 0
                                        ? 'var(--color-grey-100)'
                                        : 'var(--color-grey-900)'
                                }
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};
