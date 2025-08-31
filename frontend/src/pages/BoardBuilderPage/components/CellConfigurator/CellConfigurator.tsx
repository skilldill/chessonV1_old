import { FC, useCallback, useMemo, useState } from 'react';
import styles from './CellConfigurator.module.css';
import { Cell, Figure, FigureColor } from 'models';
import { ALL_FIGURES, LETTERS } from 'constants/chess.consts';
import cn from 'classnames';
import { BlockWithShadow, Button } from 'shared/components';
import { Input } from 'shared/components/Form/components';

export interface CellConfiguratorProps {
    beatedCellPos?: number[];

    onChangeCellConfig: (cell: Cell) => void;
    onChangeColor: (color: FigureColor) => void;
    onChangeMoveIndex: (moveIndex: number) => void;
}

export const CellConfigurator: FC<CellConfiguratorProps> = (props) => {
    const { onChangeCellConfig, onChangeColor, onChangeMoveIndex, beatedCellPos } = props;

    const [selectedFigure, setSelectedFigure] = useState('');
    const [selectedColor, setSelectedColor] = useState<FigureColor>('white');
    const [moveIndex, setMoveIndex] = useState(1);
    const [selectedBeatedCell, setSelectedBeatedCell] = useState(false);

    const handlChangeCellConfig = useCallback((figure: Figure) => {
        setSelectedFigure(`${figure.type}-${figure.color}`);
        setSelectedBeatedCell(false);
        onChangeCellConfig({ figure });
    }, []);

    const handleSelectBeatedCell = useCallback(() => {
        setSelectedFigure('');
        setSelectedBeatedCell(true);
        onChangeCellConfig({ beated: true });
    }, []);

    const handlChangeColor = useCallback((color: FigureColor) => {
        setSelectedColor(color);
        onChangeColor(color);
    }, []);

    const handleChangeMoveIndex = useCallback((index: string | number) => {
        setMoveIndex(index as number);
        onChangeMoveIndex(index as number);
    }, []);

    const beatedCellNotation = useMemo(() => !!beatedCellPos ? `${LETTERS[beatedCellPos[1]]}${8 - beatedCellPos[0]}` : '-', [beatedCellPos])

    const renderFiguresButtons = useCallback(
        (figures: Figure[]) => (
            <div className={styles.figuresButtons}>
                {figures.map((figure) => (
                    <div
                        onClick={() => handlChangeCellConfig(figure)}
                        className={cn(styles.figureButton, {
                            [styles.selected]:
                                selectedFigure ===
                                `${figure.type}-${figure.color}`,
                        })}
                        key={`${figure.type}-${figure.color}`}
                    >
                        <div
                            className={cn([
                                styles.figureButtonContent,
                                `${figure.type}-${figure.color}`,
                            ])}
                        ></div>
                    </div>
                ))}
            </div>
        ),
        [selectedFigure]
    );

    return (
        <div className={cn(['gameSideBlock', styles.cellConfigurator])}>
            <BlockWithShadow title="Выберите фигуру">
                <div className={styles.configuratorBlock}>
                    {renderFiguresButtons(
                        ALL_FIGURES.filter(({ color }) => color === 'white')
                    )}
                </div>

                <div className={styles.configuratorBlock}>
                    {renderFiguresButtons(
                        ALL_FIGURES.filter(({ color }) => color === 'black')
                    )}
                </div>
                <p className={styles.info}>
                    Чтобы удалить фигуру нажмите правой кнопкой мыши по клетке
                </p>
            </BlockWithShadow>

            <BlockWithShadow title="Выберите цвет">
                <div className={styles.configuratorBlock}>
                    <div className={styles.figuresButtons}>
                        <div
                            onClick={() => handlChangeColor('white')}
                            className={cn(styles.figureButton, {
                                [styles.selected]: selectedColor === 'white',
                            })}
                        >
                            <div
                                className={cn([
                                    styles.figureButtonContent,
                                    'king-white',
                                ])}
                            ></div>
                        </div>
                        <div
                            onClick={() => handlChangeColor('black')}
                            className={cn(styles.figureButton, {
                                [styles.selected]: selectedColor === 'black',
                            })}
                        >
                            <div
                                className={cn([
                                    styles.figureButtonContent,
                                    'king-black',
                                ])}
                            ></div>
                        </div>
                    </div>
                </div>
            </BlockWithShadow>

            <BlockWithShadow title="Битое поле">
                <div className={cn(styles.configuratorBlock)}>
                    <p className={styles.beatedCell}>{beatedCellNotation}</p>
                    <div className={styles.figuresButtons}>
                        <Button onClick={handleSelectBeatedCell} size='s' type={selectedBeatedCell ? 'primary' : 'secondary'}>
                            Выбрать
                        </Button>
                    </div>
                </div>
                <p className={styles.info}>
                    Чтобы очистить поле нажмите правой кнопкой мыши по клетке
                </p>
            </BlockWithShadow>

            {/* <BlockWithShadow title="Номер хода">
                <div className={styles.configuratorBlock}>
                    <Input
                        value={moveIndex.toString()}
                        type="number"
                        onInput={handleChangeMoveIndex}
                        min={1}
                    />
                </div>
            </BlockWithShadow> */}
        </div>
    );
};
