import { FC } from 'react';
import styles from './NotFoundPage.module.css';
import { ChessBoard, GameLayout } from 'core/components';
import { INITIAL_CELLS } from 'hooks/useRoom/useRoom.consts';
import { CHESS_BOARD_CONFIG } from 'screens/Game/components/GameField/config';
import { getChessBoardZoom } from 'screens/Game/components/GameField/utils';
import { ChessBoardWrap } from 'core/components/ChessBoardWrap';
import { useWindowOffset } from 'hooks/useWindowOffset';

type NotFoundPageProps = { 
  title?: string 
};

export const NotFoundPage: FC<NotFoundPageProps> = (props) => {
  const { title = 'Страница не найдена' } = props;
  const { windowWidth } = useWindowOffset();

  return (
    <GameLayout
      left={<></>}
      center={
        <>
          <h3 className={styles.title}>{title}</h3>
          <div className={styles.center}>
            <ChessBoardWrap>
              <ChessBoard
                watchMode={false}
                cells={INITIAL_CELLS}
                config={CHESS_BOARD_CONFIG}
                zoom={getChessBoardZoom(windowWidth)}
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
