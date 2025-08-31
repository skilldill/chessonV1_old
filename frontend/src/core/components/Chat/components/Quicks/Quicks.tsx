import { LabeledValue } from 'models/Common.models';
import { FC } from 'react';
import styles from './Quicks.module.css';

interface QuicksProps {
    items: LabeledValue[];
    onSelect: (value: string) => void;
}

export const Quicks: FC<QuicksProps> = (props) => {
    const { items, onSelect } = props;

    return (
        <div className={styles.quicks}>
            {items.map((item, i) => (
                <button
                    key={i}
                    className={styles.quick}
                    onClick={() => onSelect(item.value)}
                >
                    {item.label}
                </button>
            ))}
        </div>
    );
};
