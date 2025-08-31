import { FC } from 'react';
import styles from './MockPage.module.css';
import { image } from './poster.png';

export const MockPage: FC = () => {
  return (
    <div className={styles.mockPage}>
      <h1>Раздел находится в разработке</h1>

      <img
        className={styles.poster}
        src={image.src}
        alt="Люди играют в шахматы и улыбаются"
      />

      <div className={styles.description}>
        <p>
          <em>Не ищи все ответы сразу.</em>
        </p>
        <p>
          <em>Когда строят дорогу, камни укладывают один за другим.</em>
        </p>
      </div>
    </div>
  );
};
