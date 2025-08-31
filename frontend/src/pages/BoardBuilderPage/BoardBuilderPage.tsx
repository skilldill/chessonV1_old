import { FC, useCallback, useState } from 'react';
import styles from './BoardBuilderPage.module.css';
import { GameLayout } from 'core/components';
import { ChessBoardWrap } from 'core/components/ChessBoardWrap';
import { INITIAL_CELLS } from 'hooks/useRoom/useRoom.consts';
import { CHESS_BOARD_CONFIG } from 'pages/Game/components/GameField/config';
import { getChessBoardZoom } from 'pages/Game/components/GameField/utils';
import { ChessBoardBuilder } from 'core/components/ChessBoard/ChessBoardBuilder';
import { Cell } from 'models/ChessBoard.models';
import { CellConfigurator, FENconfigurator } from './components';
import cn from 'classnames';
import { FigureColor } from 'models';
import { Input } from 'shared/components/Form/components';
import { stateToFEN } from 'utils/FEN.utils';
import { Button } from 'shared/components/Button';

export interface BoardBuilderPageProps {}

export const BoardBuilderPage: FC = () => {
    const [boardState, setBoardState] = useState(INITIAL_CELLS);
    const [cellConfig, setCellConfig] = useState<Cell>();
    const [currentColor, setCurrentColor] = useState<FigureColor>('white');
    const [moveIndex, setMoveIndex] = useState(1);
    const [beatedCellPos, setBeatedCellPos] = useState<number[]>();

    const changeBoardState = useCallback(
        (cell: Cell, boardPos: number[]) => {
            setBoardState((prevState) => {
                const preparedState = [...prevState];
                if (cell.beated) {
                    setBeatedCellPos(boardPos);

                    return preparedState.map((row, j) =>
                        row.map((cell, i) => ({
                            ...cell,
                            beated: boardPos[0] === j && boardPos[1] === i,
                        }))
                    );
                } else {
                    preparedState[boardPos[0]][boardPos[1]] = cell;
                }
                return preparedState;
            });
        },
        []
    );

    const handleCellClick = useCallback(
        (prevCell: Cell, boardPos: number[]) => {
            if (!!cellConfig) {
                // Если новый конфиг содержит beated,
                // то обновляем клетку, а не заменяем ее свойства
                changeBoardState(cellConfig, boardPos);
            }
        },
        [changeBoardState, cellConfig]
    );

    const handleCellRightClick = useCallback(
        (prevCell: Cell, boardPos: number[]) => {
            changeBoardState({}, boardPos);
        },
        [changeBoardState, cellConfig]
    );

    const getCursorClassCSS = useCallback(() => {
        if (!cellConfig || (!cellConfig.figure && !cellConfig.beated)) return '';

        return styles.cursorTarget;
    }, [cellConfig]);

    const handleCopyFEN = useCallback(async () => {
        try {
            await navigator.clipboard.writeText(
                stateToFEN(boardState, currentColor)
            );
        } catch (error) {
            console.error(error);
            alert('Ошибка при копировании ссылки, скопируйте ссылку вручную');
        }
    }, [boardState, currentColor]);

    return (
        <GameLayout
            left={
                <CellConfigurator
                    onChangeCellConfig={setCellConfig}
                    onChangeColor={setCurrentColor}
                    onChangeMoveIndex={setMoveIndex}
                    beatedCellPos={beatedCellPos}
                />
            }
            center={
                <>
                    <div className={styles.fenRow}>
                        <Input
                            value={stateToFEN(boardState, currentColor, moveIndex)}
                            disabled
                        />
                        <Button size="s" fluid onClick={handleCopyFEN}>
                            Копировать
                        </Button>
                    </div>

                    <div className={cn([styles.center, getCursorClassCSS()])}>
                        <ChessBoardWrap>
                            <ChessBoardBuilder
                                watchMode={false}
                                cells={boardState}
                                config={CHESS_BOARD_CONFIG}
                                zoom={getChessBoardZoom()}
                                onChange={() => {}}
                                onClick={handleCellClick}
                                onRightClick={handleCellRightClick}
                                onEnd={() => {}}
                            />
                        </ChessBoardWrap>
                    </div>
                </>
            }
            right={
                <FENconfigurator
                    boardState={boardState}
                    currentColor={currentColor}
                    moveIndex={moveIndex}
                />
            }
        />
    );
};
