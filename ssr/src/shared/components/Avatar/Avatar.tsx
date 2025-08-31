import { FC, useCallback } from 'react';
import styles from './Avatar.module.css';
import { getColorByName } from './Avatar.utils';
import { useNavigate } from '@tramvai/module-router';
import cn from 'classnames';

export interface AvatarProps {
  size?: number;
  fullName?: string;
  link?: string;
}

const BASE_SIZE = 40;

export const Avatar: FC<AvatarProps> = (props) => {
  const { size = BASE_SIZE, fullName, link } = props;
  const navigateTo = useNavigate();

  const getFirtsLetterName = useCallback(() => {
    if (!!fullName && fullName.length > 0) {
      const [firstName] = fullName.split(' ');
      return firstName[0].toUpperCase();
    }

    return ' ';
  }, [fullName]);

  const handleClick = useCallback(() => {
    if (link && link.length > 0) {
      navigateTo(link);
    }
  }, [link]);

  return (
    <div
      className={cn(styles.avatar, { [styles.link]: !!link })}
      style={{
        // TODO: если использовать, то в мозиле ломается
        // zoom: size / BASE_SIZE,
        // scale: size / BASE_SIZE,
        background: getColorByName(fullName || ' '),
        width: size,
        height: size,
        fontSize: 16 * (size / BASE_SIZE),
      }}
      onClick={handleClick}
    >
      {getFirtsLetterName()}
    </div>
  );
};
