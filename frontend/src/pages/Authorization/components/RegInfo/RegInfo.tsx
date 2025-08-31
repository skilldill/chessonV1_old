import { FC } from 'react';
import styles from './RegInfo.module.css';
import { EXTERNAL_LINKS } from 'constants/urls.consts';

export const RegInfo: FC = () => {
    return (
        <div className={styles.regInfo}>
            <p>
                На данный момент{' '}
                <a className={styles.link} href="https://chesson.ru">
                    chesson.ru
                </a>{' '}
                работает в тестовом режиме. Для регистрации необходим ключ,
                который мы можем отправить вам на почту. Для получения ключа
                напишите нам на почту{' '}
                <a className={styles.link} href={EXTERNAL_LINKS.help}>
                    chessonru@yandex.ru
                </a>{' '}
                письмо с темой:
            </p>
            <p>
                <b>Ключ для регистрации в chesson.ru</b>
            </p>
        </div>
    );
};
