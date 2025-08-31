import { ChessBoardConfig, Figure, FigureColor } from 'models';
import { FC, useCallback } from 'react';
import styles from './FigurePicker.module.css';
import { getFiguresByColor } from './FigurePicker.utils';
import cn from 'classnames';

interface FigurePickerProps {
    config: ChessBoardConfig;
    color: FigureColor;
    forPawnTransform?: boolean;

    onSelect: (figure: Figure) => void;
}

export const FigurePicker: FC<FigurePickerProps> = (props) => {
    const { config, color, onSelect, forPawnTransform = false } = props;

    const handleChange = useCallback(
        (figure: Figure) => {
            onSelect(figure);
        },
        [onSelect]
    );

    return (
        <div className={styles.figurePicker}>
            {getFiguresByColor(color, forPawnTransform).map((figure) => (
                <div
                    key={figure.type}
                    className={cn([
                        styles.figurePickerItem,
                        `${figure.type}-${figure.color}`,
                    ])}
                    style={{
                        width: config.cellSize,
                        height: config.cellSize,
                    }}
                    onClick={() => handleChange(figure)}
                ></div>
            ))}
        </div>
    );
};
