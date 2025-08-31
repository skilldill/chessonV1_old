import { Cell, Figure, FigureColor, MoveData } from 'models';
import { MouseEvent, useCallback, useEffect, useMemo } from 'react';
import { FC, useState } from 'react';
import { JSGameService } from 'core/services';
import styles from './ChessBoard.module.css';
import {
    checkPositionsHas,
    getCellClassName,
    getConfigWithZoom,
} from './ChessBoard.utils';
import cn from 'classnames';
import { FigurePicker } from 'core/components/FigurePicker';
import { Arrow } from './components';
import { ChessBoardProps } from './ChessBoard.models';

export const ChessBoard: FC<ChessBoardProps> = (props) => {
    const {
        cells,
        reverse,
        config,
        onChange,
        onEnd,
        playerColor,
        externalCurrentColor,
        externalMoveVector,
        zoom = 1,
    } = props;

    const [chessBoardHtml, setChessBoardHtml] = useState<HTMLElement | null>();

    const [cellsState, setCellsState] = useState<Cell[][]>([]);
    const [holdingFigure, setHoldingFigure] = useState<Figure>();

    // Позиция с которой взяли фигуру в координатах доски
    const [fromBoardPos, setFromBoardPos] = useState<number[]>();

    // Позиция курсора в пикселях
    const [mousePos, setMousePos] = useState<number[]>();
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

    // Для стрелочек и меток
    const [startArrowCoord, setStartArrowCoord] = useState<number[]>();
    const [arrowsCoords, setArrowsCoords] = useState<
        { start: number[]; end: number[] }[]
    >([]);
    const [markedCoords, setMarkedCoords] = useState<number[][]>([]);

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
    const preparedMoveVector = useMemo(() => {
        if (!!moveVector) return moveVector;

        if (!externalMoveVector) return undefined;

        if (reverse) return JSGameService.reverseMoveVector(externalMoveVector);

        return externalMoveVector;
    }, [externalCurrentColor, reverse, moveVector, externalMoveVector]);

    // Инициализация доски
    useEffect(() => {
        const chessBoardRef = document.getElementById('chessBoard');
        setChessBoardHtml(chessBoardRef);
    }, []);

    // Обновление состояние, которое может обновляться внешне
    useEffect(() => {
        reverse
            ? setCellsState(JSGameService.reverseChessBoard(cells))
            : setCellsState(cells);
        setCurrentColor((prevValue) => {
            // В данном случае изадем звук тогда, когда сходил соперник
            if (prevValue !== playerColor) {
                // TODO: Добавить звук за ход
            }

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

                if (JSGameService.hasFigure(cellsState, to)) {
                    // TODO: звук съедания фигуры
                } else {
                    // TODO: звук хода
                }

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

    const setPlayFigureByGrab = useCallback(
        (cell: Cell, boardPos: number[]) => {
            setFromBoardPos(boardPos);
            setHoldingFigure(cell.figure);
            document.body.style.cursor = 'grabbing';

            showPossibleMoves(boardPos);
        },
        [showPossibleMoves]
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

    /**
     * Для начала рисования стрелочек
     */
    const startRenderArrow = useCallback(
        (boardPos: number[]) => {
            // Очищаем данные для кликнутой фигуры
            setFromBoardPos(undefined);
            setClickedFigure(undefined);
            setNextMovesPositions([]);

            // Позиция в пикселях для отрисовки
            const startPos = [
                (boardPos[0] + 1) * cellSize - cellSize / 2 - 10,
                (boardPos[1] + 1) * cellSize - cellSize / 2,
            ];

            setStartArrowCoord(startPos);
        },
        [cellSize]
    );

    /**
     * Для отмечания клеток
     */
    const markingCell = useCallback((boardPos: number[]) => {
        setMarkedCoords((prevMarked) => {
            const foundPos = prevMarked.find(
                (markedPos) =>
                    markedPos[0] === boardPos[0] && markedPos[1] === boardPos[1]
            );

            if (!!foundPos) {
                const filtredMarkedCoords = prevMarked.filter(
                    (markedPos) =>
                        markedPos[0] !== boardPos[0] ||
                        markedPos[1] !== boardPos[1]
                );

                return filtredMarkedCoords;
            }

            return [...prevMarked, boardPos];
        });
    }, []);

    /**
     * Обрабатывает взятие фигуры
     */
    const grabFigure = useCallback(
        (cell: Cell, boardPos: number[]) => {
            setStartArrowCoord(undefined);
            setArrowsCoords([]);
            setMarkedCoords([]);

            // Режим игры
            if (!!playerColor) {
                if (!!cell.figure && cell.figure.color === playerColor) {
                    setPlayFigureByGrab(cell, boardPos);
                }
                return;
            }

            // Режим анализа
            if (!!cell.figure && cell.figure.color === currentColor) {
                setPlayFigureByGrab(cell, boardPos);
            }
        },
        [currentColor, setPlayFigureByGrab, playerColor]
    );

    const handleMouseDown = useCallback(
        (event: MouseEvent, cell: Cell, boardPos: number[]) => {
            // Нажатие левой кнопки мыши
            if (event.button === 0) {
                grabFigure(cell, boardPos);
            }

            // Нажатие правой кнопки мыши
            if (event.button === 2) {
                startRenderArrow(boardPos);
            }
        },
        [grabFigure, startRenderArrow]
    );

    const handleClickCell = useCallback(
        (event: MouseEvent, cell: Cell, boardPos: number[]) => {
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
                } else {
                    setFromBoardPos(undefined);
                    setClickedFigure(undefined);
                    setNextMovesPositions([]);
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

    const handleMouseMove = useCallback(
        (event: MouseEvent) => {
            if (!!chessBoardHtml) {
                const { pageX, pageY } = event;
                const { offsetLeft, offsetTop } = chessBoardHtml;

                const posX = pageX - offsetLeft;
                const posY = pageY - offsetTop;

                setMousePos([posX, posY]);
            }
        },
        [chessBoardHtml]
    );

    const handleCellMouseUpCell = useCallback(
        (pos: number[]) => {
            if (!!startArrowCoord) {
                const arrowEnd = [
                    (pos[0] + 1) * cellSize - cellSize / 2 - 10,
                    (pos[1] + 1) * cellSize - cellSize / 2,
                ];

                if (
                    startArrowCoord[0] === arrowEnd[0] &&
                    startArrowCoord[1] === arrowEnd[1]
                ) {
                    markingCell(pos);
                    return;
                }

                if (
                    startArrowCoord[0] !== arrowEnd[0] ||
                    startArrowCoord[1] !== arrowEnd[1]
                ) {
                    setArrowsCoords((prevArrows) => [
                        ...prevArrows,
                        {
                            start: startArrowCoord,
                            end: arrowEnd,
                        },
                    ]);
                }

                setStartArrowCoord(undefined);
            }

            if (!holdingFigure) return;

            if (
                !!fromBoardPos &&
                !!playerColor &&
                playerColor !== currentColor
            ) {
                return;
            }

            moveFigure(fromBoardPos!, pos, holdingFigure);
        },
        [
            fromBoardPos,
            holdingFigure,
            moveFigure,
            playerColor,
            currentColor,
            startArrowCoord,
            cellSize,
        ]
    );

    const handleMouseUp = useCallback(() => {
        setHoldingFigure(undefined);
        setStartArrowCoord(undefined);
        document.body.style.cursor = 'initial';
    }, []);

    // Для очистки от обработки событий
    useEffect(() => {
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [handleMouseUp]);

    const hasCheck = useCallback(
        (cell: Cell) =>
            !!cell.figure &&
            cell.figure.type === 'king' &&
            cell.figure.color === currentColor &&
            linesWithCheck.length > 0,
        [currentColor, linesWithCheck]
    );

    // Возвращает true если клетку отметили
    // при рисовании стрелочек и нанесения
    // метки на доске
    const hasMark = useCallback(
        (coord: number[]) => {
            const foundCoord = markedCoords.find(
                (markedCoord) =>
                    markedCoord[0] === coord[0] && markedCoord[1] === coord[1]
            );

            return !!foundCoord;
        },
        [markedCoords]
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
            // TODO: звук хода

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
                    if (prevLines.length === 0 && linesWithCheck.length > 0) {
                        // TODO добавить звук шахаы
                    }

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
            onMouseMove={handleMouseMove}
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

            {/* Слой для контроля положения фигуры на доске */}
            <div className={styles.chessBoardControlLayer}>
                {cellsState.map((row, j) => (
                    <div className={styles.chessBoardRow} key={j}>
                        {row.map((cell, i) => (
                            <div
                                key={`${j}${i}`}
                                className={styles.chessBoardCell}
                                data-type="cell"
                                style={{
                                    width: cellSize,
                                    height: cellSize,
                                    cursor: !!holdingFigure
                                        ? 'grabbing'
                                        : !!clickedFigure
                                        ? 'pointer'
                                        : 'grab',
                                }}
                                onMouseUp={() => handleCellMouseUpCell([i, j])}
                                onMouseDown={(event) =>
                                    handleMouseDown(event, cell, [i, j])
                                }
                                onClick={(event) =>
                                    handleClickCell(event, cell, [i, j])
                                }
                            />
                        ))}
                    </div>
                ))}
            </div>

            {/* Фигура которую держит игрок */}
            {!!holdingFigure && !!mousePos && (
                <div
                    className={cn([
                        styles.chessBoardFingure,
                        `${holdingFigure.type}-${holdingFigure.color}`,
                    ])}
                    style={{
                        position: 'absolute',
                        zIndex: 90,
                        top: mousePos![1] - cellSize / 2,
                        left: mousePos![0] - cellSize / 2,
                        width: cellSize - 2,
                        height: cellSize - 2,
                        cursor: !!holdingFigure ? 'grabbing' : 'grab',
                    }}
                ></div>
            )}

            {/* Слой для рисования стрелочек */}
            <div className={styles.arrowsLayer}>
                {!!startArrowCoord && !!mousePos && (
                    <Arrow start={startArrowCoord} end={mousePos} />
                )}
                {arrowsCoords.map((coords, i) => (
                    <Arrow key={i} {...coords} />
                ))}
            </div>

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
                                    [styles.chessBoardCellMarked]: hasMark([
                                        i,
                                        j,
                                    ]),
                                }
                            )}
                            data-type="cell"
                            style={{
                                width: cellSize,
                                height: cellSize,
                                // TODO: добавить возможность цветов из конфига
                                // backgroundColor:  getCellBg(config, [i, j], !!fromBoardPos && (fromBoardPos[0] === i && fromBoardPos[1] === j))
                            }}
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
