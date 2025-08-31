import { FC, useCallback, useState } from 'react';
import { Button, Modal } from 'shared/components';
import { GameWithFriend } from '../GameWithFriend';

export interface CustomGamesProps {
  onCreateFriend: (time: number, timeAdd: number) => void;
}

export const CustomGames: FC<CustomGamesProps> = (props) => {
  const { onCreateFriend } = props;

  const [showModal, setShowModal] = useState(false);

  const handleCreateGame = useCallback(() => {
    setShowModal(true);
  }, []);

  return (
    <>
      <Button size="s" onClick={handleCreateGame}>
        Создать комнату
      </Button>
      <Modal show={showModal} onClose={() => setShowModal(false)}>
        <GameWithFriend onCreate={onCreateFriend} />
      </Modal>
    </>
  );
};
