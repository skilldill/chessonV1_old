import { FC, useCallback, useEffect } from 'react';
import { Cell, MoveData } from 'models';
import { useRoom } from 'hooks';
import {
  GameField,
  ResultModal,
  SearchOpponentScreen,
  WaitScreen,
} from './components';
import styles from './Game.module.css';
import { useGlobalCommonStore } from 'hooks/useGlobalCommonStore';
import { useNavigate, useRoute } from '@tramvai/module-router';
import { useProfile } from 'hooks/useProfile';

export const Game: FC = () => {
  const route = useRoute();
  const { roomId } = route.params;

  const navigateTo = useNavigate();
  const globalStore = useGlobalCommonStore();
  const { profile } = useProfile();

  const {
    gameStarted,
    regInRoom,
    sendMove,
    color,
    boardState,
    currentColor,
    closeSse,
    moveVector,
    isWatcher,
    fetchRoom,
    gameResult,
    offerDraw,
    surrender,
    offeredDraw,
    acceptDraw,
    gameOver,
    offerRematch,
    offeredRematch,
    acceptRematch,
    roomFilled,
    whiteTime,
    blackTime,
    cancelRandomRoom,
    cancelRandomRoomWithRatings,
    roomTimeConfig,
    chatMessages,
    sendChatMessage,
    historyMoves,
    roomPlayer,
    roomOpponent,
  } = useRoom();

  useEffect(() => {
    fetchRoom(roomId!);
  }, [roomId]);

  const handleRegForGame = useCallback(() => {
    regInRoom(roomId!);
  }, []);

  const handleRegForWatching = useCallback(() => {
    regInRoom(roomId!, true);
  }, []);

  useEffect(() => {
    if (globalStore.isSelfRoom || globalStore.isRandomRoom) {
      handleRegForGame();
    }
  }, []);

  const handleBack = useCallback(() => {
    globalStore.setSelfGame(false);
    globalStore.setIsRandomRoom(false);
    closeSse();

    navigateTo('/');
  }, [navigateTo]);

  const handleCancelRandomRoom = useCallback(() => {
    if (!!profile) cancelRandomRoomWithRatings();
    else cancelRandomRoom();
  }, [cancelRandomRoom, profile]);

  const handleSendMove = (state: Cell[][], move: MoveData) => {
    sendMove(state, move);
  };

  const handleOfferDraw = useCallback(() => {
    offerDraw(roomId!);
  }, [offerDraw, roomId]);

  const handleAcceptDraw = useCallback(() => {
    acceptDraw(roomId!);
  }, [acceptDraw, roomId]);

  const handleSurrender = useCallback(() => {
    surrender(roomId!);
  }, [surrender, roomId]);

  const handleOfferRematch = useCallback(() => {
    offerRematch(roomId!);
  }, [offerRematch, roomId]);

  const handleAcceptRematch = useCallback(() => {
    acceptRematch(roomId!);
  }, [acceptRematch, roomId]);

  const handleSendChatMessage = useCallback(
    (message: string) => {
      sendChatMessage(message);
    },
    [sendChatMessage]
  );

  return (
    <div className={styles.game}>
      {gameStarted || globalStore.isRandomRoom ? (
        roomFilled ? (
          <GameField
            isWatcher={isWatcher}
            boardState={boardState}
            color={color!}
            currentColor={currentColor}
            historyMoves={historyMoves}
            moveVector={moveVector}
            onSendMove={handleSendMove}
            onBack={handleBack}
            onOfferDraw={handleOfferDraw}
            onAcceptDraw={handleAcceptDraw}
            onSurrender={handleSurrender}
            offeredDraw={offeredDraw}
            gameOver={gameOver}
            onAcceptRematch={handleAcceptRematch}
            onOfferRematch={handleOfferRematch}
            offeredRematch={offeredRematch}
            blackTime={blackTime}
            whiteTime={whiteTime}
            timeConfig={roomTimeConfig}
            chatMessages={chatMessages}
            onSendChatMessage={handleSendChatMessage}
            roomPlayer={roomPlayer}
            roomOpponent={roomOpponent}
          />
        ) : (
          <SearchOpponentScreen onCancel={handleCancelRandomRoom} />
        )
      ) : (
        <WaitScreen
          roomId={roomId!}
          isAuthorRoom={globalStore.isSelfRoom}
          onRegForGame={handleRegForGame}
          onRegForWatch={handleRegForWatching}
          onBack={handleBack}
        />
      )}

      <ResultModal
        result={gameResult}
        offeredRematch={offeredRematch}
        onOfferRematch={handleOfferRematch}
        onAcceptRematch={handleAcceptRematch}
        onBack={handleBack}
      />
    </div>
  );
};
