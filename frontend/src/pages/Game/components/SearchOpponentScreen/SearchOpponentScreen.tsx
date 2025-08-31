import { FC } from 'react';
import styles from './SearchOpponentScreen.module.css';
import { Button } from 'shared/components';

type SearchOpponentScreenProps = {
    onCancel: () => void;
};

export const SearchOpponentScreen: FC<SearchOpponentScreenProps> = ({
    onCancel,
}) => {
    return (
        <div className={styles.waitPage}>
            <p>Идет поиск подходящего соперника</p>

            <Button fluid onClick={onCancel}>
                Отменить
            </Button>
        </div>
    );
};
