import { FC } from 'react';
import styles from './AuthYandex.module.css';
import { Button } from 'shared/components';

export interface AuthYandexProps {}

const getAuthYandexUrl = (clientId: string, redirectUrl: string) =>
    `https://oauth.yandex.ru/authorize?response_type=code&client_id=${clientId}&redirect_uri=${redirectUrl}`;

export const AuthYandex: FC<AuthYandexProps> = (props) => {
    const {} = props;

    const handleClickAuthYandex = () => {
        window.location.href = getAuthYandexUrl('', '');
    };

    return (
        <Button
            className={styles.authYandexButton}
            onClick={handleClickAuthYandex}
            fluid
        >
            <div className={styles.yandexLogo} />
            <span className={styles.YaContent}> Войти с Яндекс ID </span>
        </Button>
    );
};
