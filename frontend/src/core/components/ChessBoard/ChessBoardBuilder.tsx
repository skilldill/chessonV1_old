import { Cell } from 'models';
import { MouseEvent, useCallback, useMemo } from 'react';
import { FC } from 'react';
import styles from './ChessBoard.module.css';
import { getCellClassName, getConfigWithZoom } from './ChessBoard.utils';
import cn from 'classnames';
import { ChessBoardProps } from './ChessBoard.models';

type ChessBoardBuilderProps = ChessBoardProps & {
    onClick?: (cell: Cell, boardPos: number[]) => void;
    onRightClick?: (cell: Cell, boardPos: number[]) => void;
};

export const ChessBoardBuilder: FC<ChessBoardBuilderProps> = (props) => {
    const { cells, config, zoom = 1, onClick, onRightClick } = props;

    // Подготовительные конфиги для отрисовки
    const cellSize = useMemo(
        () => getConfigWithZoom(config, zoom).cellSize,
        [config, zoom]
    );

    const moveIndicatorSize = useMemo(() => cellSize / 4.5, [cellSize]);
    const moveIndicatorPos = useMemo(
        () => cellSize / 2 - moveIndicatorSize / 2,
        [cellSize, moveIndicatorSize]
    );

    const handleClickCell = useCallback(
        (event: MouseEvent, cell: Cell, boardPos: number[]) => {
            onClick?.(cell, boardPos);
        },
        [onClick]
    );

    const handleRightClickCell = useCallback(
        (event: MouseEvent, cell: Cell, boardPos: number[]) => {
            if (event.button === 2) {
                console.log(event.button);
                onRightClick?.(cell, boardPos);
            }
        },
        [onRightClick]
    );

    return (
        <div
            id="chessBoard"
            className={styles.chessBoard}
            onContextMenu={(event) => event.preventDefault()}
            style={{
                width: cellSize * cells.length,
                height: cellSize * cells.length,
            }}
        >
            {/* Слой для рисования клеток с фигурами */}
            {cells.map((row, j) => (
                <div className={styles.chessBoardRow} key={j}>
                    {row.map((cell, i) => (
                        <div
                            key={`${j}${i}`}
                            onClick={(event) =>
                                handleClickCell(event, cell, [j, i])
                            }
                            onMouseUp={(event) =>
                                handleRightClickCell(event, cell, [j, i])
                            }
                            className={cn([
                                styles.chessBoardCell,
                                styles[getCellClassName(config, [i, j], false)],
                            ])}
                            data-type="cell"
                            style={{
                                width: cellSize,
                                height: cellSize,
                                // TODO: добавить возможность цветов из конфига
                                // backgroundColor:  getCellBg(config, [i, j], !!fromBoardPos && (fromBoardPos[0] === i && fromBoardPos[1] === j))
                            }}
                        >
                            <div
                                className={styles.nextMoveIndicator}
                                style={{
                                    width: moveIndicatorSize,
                                    height: moveIndicatorSize,
                                    top: `${moveIndicatorPos}px`,
                                    left: `${moveIndicatorPos}px`,
                                }}
                            />

                            {!!cell.figure && (
                                <div
                                    className={cn([
                                        styles.chessBoardFingure,
                                        `${cell.figure.type}-${cell.figure.color}`,
                                    ])}
                                ></div>
                            )}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};
