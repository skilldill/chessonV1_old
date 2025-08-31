import { BeatedCountsData, Cell, FigureColor } from 'models';
import { FC, ReactNode, useCallback, useEffect, useState } from 'react';
import { JSGameService } from 'core/services';
import cn from 'classnames';
import styles from './BeatedFiguresIndicator.module.css';

export interface BeatedFiguresIndicatorProps {
    state: Cell[][];
    color: FigureColor;
}

export const BeatedFiguresIndicator: FC<BeatedFiguresIndicatorProps> = (
    props
) => {
    const { color, state } = props;

    const [countsData, setCountsData] = useState<BeatedCountsData>();

    useEffect(() => {
        const data = JSGameService.getBeatedFigures(state, color);
        setCountsData(data);
    }, [state, color]);

    const renderFigures = useCallback(
        (data: BeatedCountsData) => {
            const figureNames = Object.keys(data);
            const figuresClasses: string[] = [];

            figureNames.forEach((name) => {
                for (let i = 0; i < (data as any)[name]; i++) {
                    figuresClasses.push(`${name}-${color}`);
                }
            });

            return (
                <>
                    {figuresClasses.map((className, i) => (
                        <div
                            className={cn([styles.figureBlock, className])}
                            key={i}
                        />
                    ))}
                </>
            );
        },
        [color]
    );

    return (
        <div className={cn([styles.beatedFiguresIndicator, 'scrollbar'])}>
            {!!countsData && renderFigures(countsData)}
        </div>
    );
};
