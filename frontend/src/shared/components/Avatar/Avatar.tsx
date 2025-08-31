import { FC, useCallback } from 'react';
import styles from './Avatar.module.css';
import { getColorByName } from './Avatar.utils';

export interface AvatarProps {
    size?: number;
    fullName?: string;
}

const BASE_SIZE = 40;

export const Avatar: FC<AvatarProps> = (props) => {
    const { size = BASE_SIZE, fullName } = props;

    const getFirtsLetterName = useCallback(() => {
        if (!!fullName && fullName.length > 0) {
            const [firstName] = fullName.split(' ');
            return firstName[0].toUpperCase();
        }

        return ' ';
    }, [fullName]);

    return (
        <div
            className={styles.avatar}
            style={{
                // TODO: если использовать, то в мозиле ломается
                // zoom: size / BASE_SIZE,
                // scale: size / BASE_SIZE,
                background: getColorByName(fullName || ' '),
                width: size,
                height: size,
                fontSize: 16 * (size / BASE_SIZE),
            }}
        >
            {getFirtsLetterName()}
        </div>
    );
};
