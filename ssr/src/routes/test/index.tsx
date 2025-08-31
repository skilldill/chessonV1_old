import { ChessBoard } from 'core/components';
import { ChessBoardWrap } from 'core/components/ChessBoardWrap';
import { INITIAL_CELLS } from 'hooks/useRoom/useRoom.consts';
import { CHESS_BOARD_CONFIG } from 'screens/Game/components/GameField/config';

const Test = () => {
  return (
    <ChessBoardWrap>
      <ChessBoard
        onChange={() => {}}
        onEnd={() => {}}
        cells={INITIAL_CELLS}
        config={CHESS_BOARD_CONFIG}
      />
    </ChessBoardWrap>
  );
};

export default Test;
