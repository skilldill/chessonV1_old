import { FC, useCallback } from 'react';
import { Button, Form, FormField } from '~shared/components';
import { useForm } from '~shared/components/Form/useForm';
import styles from './CreateTournamentPage.module.css';
import { TournamentPlayerRow } from './TournamentPlayerRow';

type CreateTournamentPageProps = {
  players: string[];
  onAddPlayer: (playerName: string) => void;
  onCreateTournament: () => void;
  onRemovePlayer: (playerName: string) => void;
};

export const CreateTournamentPage: FC<CreateTournamentPageProps> = (props) => {
  const { onAddPlayer, onCreateTournament, onRemovePlayer, players } = props;
  const [form] = useForm();

  const addPlayerFormFields: FormField[] = [
    {
      name: 'playerName',
      placeholder: 'Введите имя участника',
    },
  ];

  const handleAddPlayer = useCallback(
    (formData: any) => {
      const { playerName } = formData;
      if (players.includes(playerName)) return;

      onAddPlayer(playerName);
      form.changeValues({ playerName: '' });
    },
    [form, players]
  );

  return (
    <div>
      <h2>Турнир по круговой системе</h2>
      <Form
        inline
        form={form}
        fields={addPlayerFormFields}
        onSubmit={handleAddPlayer}
        submit={{ text: 'Добавить', size: 's' }}
      />
      <div className={styles.playersTable}>
        {players.length === 0 && (
          <p className={styles.emptyPlayersInfo}>
            Для создания турнира необходимо минимум 3 участника
          </p>
        )}
        {players.map((playerName) => (
          <TournamentPlayerRow
            onRemove={onRemovePlayer}
            key={playerName}
            playerName={playerName}
          />
        ))}
      </div>
      <div className={styles.createButton}>
        <Button fluid onClick={onCreateTournament} size="s">
          Создать турнир
        </Button>
      </div>
    </div>
  );
};
