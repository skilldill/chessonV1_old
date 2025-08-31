import { FC } from 'react';
import { Avatar } from '../Avatar/Avatar';
import styles from './Avatars.module.css';

export interface AvatarsProps {
    names: string[];
    size?: number;
}

export const Avatars: FC<AvatarsProps> = (props) => {
    const { names, size = 40 } = props;

    return (
        <div className={styles.avatars}>
            {names.map((name, i) => (
                <div
                    key={name}
                    style={{
                        transform: i === 0 ? 'translateX(8px)' : 'none',
                        zIndex: names.length - i,
                    }}
                >
                    <Avatar fullName={name} size={size} key={i} />
                </div>
            ))}
        </div>
    );
};
