import { Cell, Figure, FigureColor, MoveData } from 'models';
import { useCallback, useEffect, useMemo } from 'react';
import { FC, useState } from 'react';
import { JSGameService } from 'core/services';
import styles from './ChessBoard.module.css';
import { checkPositionsHas, getCellClassName } from './ChessBoard.utils';
import cn from 'classnames';
import { FigurePicker } from 'core/components/FigurePicker';
import { ChessBoardProps } from './ChessBoard.models';

export const ChessBoardMobile: FC<ChessBoardProps> = (props) => {
    const {
        cells,
        reverse,
        config,
        onChange,
        onEnd,
        playerColor,
        externalCurrentColor,
        externalMoveVector,
        watchMode,
    } = props;

    const [cellsState, setCellsState] = useState<Cell[][]>([]);
    const [holdingFigure, setHoldingFigure] = useState<Figure>();

    // Позиция с которой взяли фигуру в координатах доски
    const [fromBoardPos, setFromBoardPos] = useState<number[]>();

    // Позиция курсора в пикселях
    const [moveVector, setMoveVector] = useState<number[][]>();

    // Возможные клетки для следующих ходов
    const [nextMovesPositions, setNextMovesPositions] = useState<number[][]>();

    const [currentColor, setCurrentColor] = useState<FigureColor>();

    // Линии по которым есть шах
    const [linesWithCheck, setLinesWithCheck] = useState<number[][][]>([]);

    // Используется при превращении пешки в фигуру
    const [showFigurePicker, setShowFigurePicker] = useState(false);
    const [targetPos, setTargetPos] = useState<number[]>();

    // Для кликов
    // Записываются позиции только с фигурами
    const [clickedFigure, setClickedFigure] = useState<Figure>();

    // Подготовительные конфиги для отрисовки
    const cellSize = window.innerWidth / 8;
    const moveIndicatorSize = useMemo(() => cellSize / 4.5, [cellSize]);
    const moveIndicatorPos = useMemo(
        () => cellSize / 2 - moveIndicatorSize / 2,
        [cellSize, moveIndicatorSize]
    );
    const preparedMoveVector = useMemo(() => {
        if (!!moveVector) return moveVector;

        if (!externalMoveVector) return undefined;

        if (reverse) return JSGameService.reverseMoveVector(externalMoveVector);

        return externalMoveVector;
    }, [externalCurrentColor, reverse, moveVector]);

    // Обновление состояние, которое может обновляться внешне
    useEffect(() => {
        reverse
            ? setCellsState(JSGameService.reverseChessBoard(cells))
            : setCellsState(cells);
        setCurrentColor((prevValue) => {
            // Если идет онлайн игра
            // то currentColor задается внешне
            if (!!externalCurrentColor) {
                return externalCurrentColor;
            }

            const value =
                prevValue === 'black' || prevValue === undefined
                    ? 'white'
                    : 'black';
            return value;
        });
    }, [cells, reverse, externalCurrentColor, playerColor]);

    // Если идет онлайн игра, то нужно
    // убирать локальный moveVector
    // чтобы отобразить
    useEffect(() => {
        if (!!externalMoveVector) setMoveVector(undefined);
    }, [externalMoveVector]);

    const toggleCurrentColor = useCallback(() => {
        // Если externalCurrentColor
        // то доска сама контролирует чей ход
        if (externalCurrentColor === undefined)
            setCurrentColor((prevValue) =>
                prevValue === 'black' ? 'white' : 'black'
            );
    }, [externalCurrentColor]);

    /**
     * Отмечает на доске куда можно сходить фигуре
     * @param pos Позиция с фигурой, для которой находит возможные ходы
     */
    const showPossibleMoves = useCallback(
        (pos: number[]) => {
            const nextMoves = JSGameService.getNextMoves(
                cellsState,
                pos,
                linesWithCheck,
                reverse
            );
            setNextMovesPositions(nextMoves);
        },
        [cellsState, linesWithCheck, reverse]
    );

    const moveFigure = useCallback(
        (from: number[], to: number[], figure: Figure) => {
            const inNextMoves = checkPositionsHas(nextMovesPositions, to);

            const conditionForDoMove =
                (to[0] !== from[0] || to[1] !== from[1]) && inNextMoves;

            if (conditionForDoMove) {
                const changedState = JSGameService.changeState(
                    cellsState,
                    figure,
                    to,
                    from,
                    !!reverse
                );

                // Если playetColor не задан, то
                // Доска работает в режиме анализа
                // Можно менять состояние внутри доски
                if (playerColor === undefined) setCellsState(changedState);

                // Пешка дошла до конца доски
                // Показываем FigurePicker
                // И изменяем состояние с превращением пешки
                if (
                    figure.type === 'pawn' &&
                    (to[1] === 0 || to[1] === cellsState.length - 1)
                ) {
                    setTargetPos(to);
                    setShowFigurePicker(true);
                    return;
                }

                // Собранные данные для отправки
                const moveData: MoveData = { figure, from, to };
                setMoveVector([from, to]);

                onChange(changedState, moveData);

                toggleCurrentColor();
            }

            setHoldingFigure(undefined);
            setClickedFigure(undefined);
            setFromBoardPos(undefined);
            setNextMovesPositions(undefined);

            document.body.style.cursor = 'initial';
        },
        [
            nextMovesPositions,
            cellsState,
            reverse,
            onChange,
            playerColor,
            toggleCurrentColor,
        ]
    );

    const setPlayFigureByClick = useCallback(
        (cell: Cell, boardPos: number[]) => {
            setFromBoardPos(boardPos);
            setClickedFigure(cell.figure);
            document.body.style.cursor = 'pointer';

            showPossibleMoves(boardPos);
        },
        [showPossibleMoves]
    );

    const handleClickCell = useCallback(
        (cell: Cell, boardPos: number[]) => {
            if (!!playerColor && playerColor !== currentColor) return;

            // Первое нажатие, когда еще нет кликнутой фигуры
            if (!!cell.figure && cell.figure.color === currentColor) {
                setPlayFigureByClick(cell, boardPos);
            }

            // Второе нажатие
            if (!!clickedFigure) {
                const inNextMoves = checkPositionsHas(
                    nextMovesPositions,
                    boardPos
                );

                // Если следующее нажатие по возможному ходу
                // то перемещаем фигуру на выбранную позицию
                if (inNextMoves) {
                    moveFigure(fromBoardPos!, boardPos, clickedFigure);
                }
            }
        },
        [
            fromBoardPos,
            clickedFigure,
            currentColor,
            nextMovesPositions,
            setPlayFigureByClick,
            moveFigure,
            playerColor,
        ]
    );

    const hasCheck = useCallback(
        (cell: Cell) =>
            !!cell.figure &&
            cell.figure.type === 'king' &&
            cell.figure.color === currentColor &&
            linesWithCheck.length > 0,
        [currentColor, linesWithCheck]
    );

    // Возвращает true если клетка является той с которой
    // сходили или на которую сходили
    const hasMoved = useCallback(
        (coord: number[]) => {
            if (!preparedMoveVector) return false;

            const [moveVectorFrom, moveVectoreTo] = preparedMoveVector;

            return (
                (coord[0] === moveVectorFrom[0] &&
                    coord[1] === moveVectorFrom[1]) ||
                (coord[0] === moveVectoreTo[0] && coord[1] === moveVectoreTo[1])
            );
        },
        [preparedMoveVector]
    );

    // Обработка выбора превращения пешки
    const handleSelectFigurePicker = useCallback(
        (figure: Figure) => {
            const changedState = JSGameService.transformPawnToFigure(
                cellsState,
                fromBoardPos!,
                targetPos!,
                figure
            );

            const moveData: MoveData = {
                figure,
                from: fromBoardPos!,
                to: targetPos!,
                type: 'transform',
            };

            onChange(changedState, moveData);

            setCellsState(changedState);
            setShowFigurePicker(false);
            setHoldingFigure(undefined);
            setFromBoardPos(undefined);
            setNextMovesPositions(undefined);
            toggleCurrentColor();
        },
        [fromBoardPos, targetPos, cellsState, onChange, toggleCurrentColor]
    );

    // Эффект для проверки результата игры
    useEffect(() => {
        try {
            if (cellsState.length > 0 && !showFigurePicker) {
                const prevColor = currentColor === 'white' ? 'black' : 'white';
                const linesWithCheck = JSGameService.getLinesWithCheck(
                    cellsState,
                    prevColor,
                    reverse
                );
                const gameResult = JSGameService.getGameResult(
                    cellsState,
                    linesWithCheck,
                    currentColor!,
                    !!reverse
                );

                if (!!gameResult) {
                    // Нужно подставлять цвет победителя, а это prevColor
                    // так как currentColor уже успел измениться
                    onEnd({ ...gameResult, winColor: prevColor });
                }

                // Если до хода линий с шахом было ноль
                // а потом линий с шахом больше чем одна
                // то сделать звук шаха
                setLinesWithCheck((prevLines) => {
                    return linesWithCheck;
                });
            }
        } catch (error) {
            console.error(error);
        }
    }, [cellsState, reverse, currentColor, onEnd, showFigurePicker]);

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
            {/** Выбор в какую фигуру превратить пешку, когда она дошла до конца доски */}
            {showFigurePicker && (
                <div className={styles.chessBoardFigurePicker}>
                    <FigurePicker
                        config={config}
                        color={currentColor!}
                        forPawnTransform
                        onSelect={handleSelectFigurePicker}
                    />
                </div>
            )}

            {/* Слой для рисования клеток с фигурами */}
            {cellsState.map((row, j) => (
                <div className={styles.chessBoardRow} key={j}>
                    {row.map((cell, i) => (
                        <div
                            key={`${j}${i}`}
                            className={cn(
                                [
                                    styles.chessBoardCell,
                                    styles[
                                        getCellClassName(
                                            config,
                                            [i, j],
                                            !!fromBoardPos &&
                                                fromBoardPos[0] === i &&
                                                fromBoardPos[1] === j
                                        )
                                    ],
                                ],
                                {
                                    [styles.chessBoardCellChecked]:
                                        hasCheck(cell),
                                    [styles.chessBoardCellMoved]: hasMoved([
                                        i,
                                        j,
                                    ]),
                                }
                            )}
                            data-type="cell"
                            onTouchStart={() =>
                                watchMode ? {} : handleClickCell(cell, [i, j])
                            }
                        >
                            <div
                                className={cn([styles.nextMoveIndicator], {
                                    [styles.nextMoveIndicatorShow]:
                                        checkPositionsHas(nextMovesPositions, [
                                            i,
                                            j,
                                        ]),
                                })}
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
                                    style={{
                                        opacity:
                                            !!holdingFigure &&
                                            !!fromBoardPos &&
                                            fromBoardPos[0] === i &&
                                            fromBoardPos[1] === j
                                                ? 0.5
                                                : 1,
                                        //TODO: необходимо брать фигуры из конфига игрока, если игрок не выбрал фигуры, то будут стандартные
                                        // backgroundImage: `url(${config.figures[cell.figure.color][cell.figure.type]})`,
                                    }}
                                ></div>
                            )}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};
