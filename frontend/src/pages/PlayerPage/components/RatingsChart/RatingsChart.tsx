import { FC, useState } from 'react';
import styles from './RatingsChart.module.css';
import { RatingDto } from 'core/api/PlayersApiService';
import {
    ResponsiveContainer,
    AreaChart,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    Area,
} from 'recharts';
import {
    getCurrentRating,
    getMaxRating,
    mapRatingsForChart,
} from 'utils/rating.utils';
import { Dropdown } from 'shared/components';
import { RATING_SELECT_OPTIONS } from './RatingsChart.consts';
import { ChevronDownSVG } from 'shared/icons';

export interface RatingsChartProps {
    rating: RatingDto;
}

const TooltipPanel = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className={styles.tooltipPanel}>
                <p className="label">{`Рейтинг: ${payload[0].value}`}</p>
                <p className="intro">Дата: {payload[0].payload.renderDate}</p>
            </div>
        );
    }

    return null;
};

export const RatingsChart: FC<RatingsChartProps> = (props) => {
    const { rating } = props;

    const [ratingSelectOpened, setRatingSelectOpened] = useState(false);
    const [selectedRating, setSelectedRating] = useState(
        RATING_SELECT_OPTIONS[1]
    );

    return (
        <div className={styles.ratingsChart}>
            <div className={styles.controls}>
                <div className={styles.chartHeader}>
                    <p>Рейтинг /</p>
                    <Dropdown
                        top={20}
                        right={-120}
                        strategy="click"
                        onOpen={setRatingSelectOpened}
                        items={RATING_SELECT_OPTIONS.map((item) => ({
                            text: item.name,
                            onClick: () => setSelectedRating(item),
                        }))}
                    >
                        <p className={styles.ratingDropdown}>
                            {selectedRating.name}
                            <ChevronDownSVG
                                color="var(--color-blue-700)"
                                style={{
                                    transform: ratingSelectOpened
                                        ? 'rotate(180deg)'
                                        : 'rotate(0deg)',
                                }}
                            />
                        </p>
                    </Dropdown>
                </div>
                <div className={styles.ratingInfo}>
                    <p className={styles.currentRating}>
                        Текущий рейтинг:{' '}
                        <b>
                            {
                                getCurrentRating(
                                    (rating as any)[selectedRating.type]
                                ).value
                            }
                        </b>
                    </p>
                    <p className={styles.maxRating}>
                        Максимальный рейтинг:{' '}
                        <b>
                            {
                                getMaxRating(
                                    (rating as any)[selectedRating.type]
                                ).value
                            }
                        </b>
                    </p>
                </div>
            </div>
            <ResponsiveContainer width="100%" height="85%">
                <AreaChart
                    margin={{ top: 10, left: 0, right: 0, bottom: 0 }}
                    data={mapRatingsForChart(
                        (rating as any)[selectedRating.type]
                    )}
                >
                    <defs>
                        <linearGradient
                            id="colorUv"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="5%"
                                stopColor="var(--color-cyan-500)"
                                stopOpacity={1}
                            />
                            <stop
                                offset="95%"
                                stopColor="#FFFFFF"
                                stopOpacity={0.5}
                            />
                        </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} strokeOpacity={0.4} />
                    <XAxis
                        dataKey="date"
                        fontSize={10}
                        fontWeight={600}
                        color="var(--color-grey-100)"
                        axisLine={{ strokeOpacity: 0.1 }}
                        tickLine={false}
                        padding={{ left: 20 }}
                    />
                    <YAxis
                        width={10}
                        fontSize={10}
                        fontWeight={600}
                        strokeOpacity={0.1}
                        axisLine={false}
                        tickCount={10}
                        tickLine={{ strokeOpacity: 0.3 }}
                        tick={{ dx: 0, dy: -6, textAnchor: 'left' }}
                    />
                    <Tooltip content={<TooltipPanel />} />

                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="var(--color-cyan-600)"
                        fill="url(#colorUv)"
                        strokeWidth={3}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};
