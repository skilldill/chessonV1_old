import { FC, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import styles from './Authorization.module.css';
import {
    AuthorizationPoster,
    Login,
    RecoveryPassword,
    Registration,
} from './components';
import { TelegramRoundedSVG } from 'shared/icons';
import { EXTERNAL_LINKS, ROUTE_NAMES } from 'constants/urls.consts';

const AUTH_FORMS = ['login', 'registration'];

export const Authorization: FC = () => {
    const { formName } = useParams<{ formName: string }>();

    return (
        <div className={styles.Authorization}>
            <div className={styles.poster}>
                <AuthorizationPoster />
            </div>

            <div>
                <div className={styles.logo}>
                    <div className={styles.logoIcon} />
                    <div className={styles.logoText} />
                </div>

                <div className={styles.formBlock}>
                    {formName === 'registration' && <Registration />}

                    {formName === 'login' && (
                        <>
                            <Login />

                            {/* <div className={styles.orBlock}>
                <div />
                <span>ИЛИ</span>
                <div />
              </div> */}
                        </>
                    )}

                    {formName?.includes('recovery_password') && (
                        <RecoveryPassword />
                    )}

                    <p className={styles.acceptPolicy}>
                        Продолжая оставаться на сайте вы подтверждаете что
                        ознакомились с{' '}
                        <a href={ROUTE_NAMES.policy}>Правовой информацией</a> и
                        принимаете правила данного сайта.
                    </p>
                </div>
            </div>

            <ul className={styles.linksBlock}>
                <li className={styles.linkItem}>
                    <a href={EXTERNAL_LINKS.telegram}>
                        <TelegramRoundedSVG
                            color="#fff"
                            width={20}
                            height={20}
                            style={{ marginRight: '8px' }}
                        />
                        Telegram
                    </a>
                </li>

                <li className={styles.linkItem}>
                    <a href={EXTERNAL_LINKS.help}>Электронная почта</a>
                </li>

                <li className={styles.linkItem}>
                    © 2022-{new Date().getFullYear()}, ChessOn.ru
                </li>
            </ul>
        </div>
    );
};
