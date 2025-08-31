import { FC, useCallback, useState } from 'react';
import styles from './TabButtons.module.css';
import cn from 'classnames';

export type TabItem = {
    text: string;
    tabName: string;
    marked?: boolean;
};

export type TabButtonsProps = {
    items: TabItem[];
    widthItem?: number;
    onChange: (tabData: { text: string; tabName: string }) => void;
    size?: 's' | 'm' | 'l';
};

export const TabButtons: FC<TabButtonsProps> = (props) => {
    const { items, size, widthItem, onChange } = props;

    const [selected, setSelected] = useState<string>(items[0].tabName);

    const handleChange = useCallback(
        (item: { text: string; tabName: string }) => {
            setSelected(item.tabName);
            onChange(item);
        },
        [onChange]
    );

    return (
        <div className={styles.tabButtons}>
            {items.map(({ text, tabName, marked }) => (
                <div
                    className={cn([styles.tabButton, styles[size || 'm']], {
                        [styles.selected]: selected === tabName,
                    })}
                    onClick={() => handleChange({ text, tabName })}
                    style={{ width: widthItem }}
                    key={tabName}
                >
                    {marked && <div className={styles.mark}></div>}
                    {text}
                </div>
            ))}
        </div>
    );
};
