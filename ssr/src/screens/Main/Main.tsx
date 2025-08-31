import { useRoom } from 'hooks';
import { FC } from 'react';
import styles from './Main.module.css';
import { CustomGames } from './components/CustomGames';
import { MainMobileLayout } from './components/MainMobileLayout';

export const Main: FC = () => {
  const { createRoom } = useRoom();

  const handleCreateRoom = (time: number, timeAdd: number) => {
    createRoom({ time, timeAdd });
  };

  return (
    <MainMobileLayout>
      <div className={styles.main}>
        <div className={styles.mainContent}>
          <h1 className={styles.mainDescription}>
            <span className={styles.prettyText}>ChessOn.ru</span> <br />
            Платформа для игры в шахматы
          </h1>
          <p className={styles.subDescription}>
            Создавай собственные комнаты, различные настройки и режимы игры
            и делись ссылкой на игру с друзьями.
          </p>
          <div className={styles.mainControls}>
            <CustomGames onCreateFriend={handleCreateRoom} />
          </div>  
        </div>

        <div className={styles.mainPoster}>
          <div className={styles.poster}></div>
        </div>
      </div>
      <div className={styles.mainCards}>
        <div className={styles.card}>
          <h4 className={styles.cardTitle}>
            Концентрация и фокус
          </h4>
          <p className={styles.cardDescription}>
            Шахматы требуют глубокой концентрации и меткого фокуса, 
            что помогает развить умение сосредоточиваться на задачах 
            и повышает способность к решению проблем в других сферах жизни.
          </p>
        </div>

        <div className={styles.card}>
          <h4 className={styles.cardTitle}>
            Стратегическое мышление
          </h4>
          <p className={styles.cardDescription}>
            Игра в шахматы развивает стратегическое мышление и умение планировать вперед, 
            прогнозировать ходы и анализировать потенциальные последствия, 
            что полезно в принятии взвешенных решений в повседневной жизни.
          </p>
        </div>

        <div className={styles.card}>
          <h4 className={styles.cardTitle}>
            Критическое мышление
          </h4>
          <p className={styles.cardDescription}>
            Шахматы стимулируют к развитию критического мышления, 
            оценке различных вариантов и анализу сложных ситуаций. 
            Это способствует развитию логического мышления, 
            аргументации и умению делать обоснованные выводы.
          </p>
        </div>
      </div>
    </MainMobileLayout>
  );
};
