import { FC } from 'react';
import styles from './NotFoundPage.module.css';
import { ChessBoard, GameLayout } from 'core/components';
import { INITIAL_CELLS } from 'hooks/useRoom/useRoom.consts';
import { CHESS_BOARD_CONFIG } from 'pages/Game/components/GameField/config';
import { getChessBoardZoom } from 'pages/Game/components/GameField/utils';
import { ChessBoardWrap } from 'core/components/ChessBoardWrap';

export const NotFoundPage: FC = () => {
    return (
        <GameLayout
            left={<></>}
            center={
                <>
                    <h3 className={styles.title}>Страница не найдена</h3>
                    <div className={styles.center}>
                        <ChessBoardWrap>
                            <ChessBoard
                                watchMode={false}
                                cells={INITIAL_CELLS}
                                config={CHESS_BOARD_CONFIG}
                                zoom={getChessBoardZoom()}
                                onChange={() => {}}
                                onEnd={() => {}}
                            />
                        </ChessBoardWrap>
                    </div>
                </>
            }
            right={<></>}
        />
    );
};
