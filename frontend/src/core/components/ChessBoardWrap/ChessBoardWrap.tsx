import { FC, PropsWithChildren, useMemo } from 'react';
import { BOARD_LETERS } from './ChessBoardWrap.consts';
import styles from './ChessBoardWrap.module.css';

export interface ChessBoardWrapProps {
    reverse?: boolean;
}

export const ChessBoardWrap: FC<PropsWithChildren<ChessBoardWrapProps>> = (
    props
) => {
    const { children, reverse = false } = props;

    // Подготовка букв для отрисовки
    const preparedLetters = useMemo(
        () => (reverse ? [...BOARD_LETERS].reverse() : BOARD_LETERS),
        [reverse]
    );

    const lettersRow = useMemo(
        () => (
            <div className={styles.lettersRow}>
                <span></span>
                {preparedLetters.map((letter) => (
                    <span key={letter} className={styles.letter}>
                        {letter}
                    </span>
                ))}
                <span></span>
            </div>
        ),
        [preparedLetters]
    );

    const numbersRow = useMemo(
        () => (
            <div className={styles.numbersRow}>
                {BOARD_LETERS.map((letter, i) => (
                    <span key={`${letter}_${i}`} className={styles.letter}>
                        {reverse ? i + 1 : BOARD_LETERS.length - i}
                    </span>
                ))}
            </div>
        ),
        [reverse]
    );

    return (
        <div className={styles.wrap}>
            {lettersRow}

            <div className={styles.wrapCenter}>
                {numbersRow}

                {children}

                {numbersRow}
            </div>

            {lettersRow}
        </div>
    );
};
