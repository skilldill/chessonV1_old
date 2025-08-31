import { MobileLayout } from 'core/mobileComponents/MobileLayout';
import { useState } from 'react';
import { useCallback } from 'react';
import { FC, PropsWithChildren } from 'react';
import { Link } from 'react-router-dom';
import { Avatar } from 'shared/components';
import { CloseSVG, MenuSVG } from 'shared/icons';
import styles from './MainMobileLayout.module.css';
import cn from 'classnames';
import { useProfile } from 'core/context/Profile/useProfile';
import { EXTERNAL_LINKS, ROUTE_NAMES } from 'constants/urls.consts';

export const MainMobileLayout: FC<PropsWithChildren> = ({ children }) => {
    const { profile, logout } = useProfile();
    const [showSideBlock, setShowSideBlock] = useState(false);

    const openSideBlock = useCallback(() => {
        setShowSideBlock(true);
    }, []);

    return (
        <MobileLayout
            showSide={showSideBlock}
            // onClickBackdrop={() => setShowSideBlock(false)}
            headerClassName={styles.header}
            header={
                <div>
                    <button
                        className={styles.menuButton}
                        onClick={openSideBlock}
                    >
                        <MenuSVG width={30} color="var(--color-grey-400)" />
                    </button>
                </div>
            }
            side={
                <div className={styles.side}>
                    <div
                        className={styles.sideClose}
                        onClick={() => setShowSideBlock(false)}
                    >
                        <CloseSVG color="var(--color-grey-400)" />
                    </div>

                    {profile && (
                        <div className={styles.profileBlock}>
                            <div className={styles.profileAvatar}>
                                <div className={styles.avatarWrap}>
                                    <Avatar
                                        fullName={profile.nickname}
                                        size={80}
                                    />
                                </div>
                            </div>

                            <p className={styles.profileFullname}>
                                {profile.nickname}
                            </p>
                        </div>
                    )}

                    <ul
                        className={cn(styles.mobileMenu, {
                            [styles.mobileMenuWithoutProfile]: !profile,
                        })}
                    >
                        {!profile && (
                            <>
                                <li className={styles.mobileMenuItem}>
                                    <Link
                                        className={styles.itemLink}
                                        to={ROUTE_NAMES.authorization.replace(
                                            ':formName',
                                            'login'
                                        )}
                                    >
                                        Войти
                                    </Link>
                                </li>
                                <li className={styles.mobileMenuItem}>
                                    <Link
                                        className={styles.itemLink}
                                        to={ROUTE_NAMES.authorization.replace(
                                            ':formName',
                                            'registration'
                                        )}
                                    >
                                        Регистрация
                                    </Link>
                                </li>
                            </>
                        )}
                        <li className={styles.mobileMenuItem}>
                            <a
                                href={EXTERNAL_LINKS.telegram}
                                className={styles.itemLink}
                            >
                                Telegram
                            </a>
                        </li>
                        <li className={styles.mobileMenuItem}>
                            <a
                                href={EXTERNAL_LINKS.telegram}
                                className={styles.itemLink}
                            >
                                Написать нам
                            </a>
                        </li>
                        {profile && (
                            <li
                                className={cn([
                                    styles.mobileMenuItem,
                                    styles.itemLink,
                                    styles.itemLogout,
                                ])}
                                onClick={logout}
                            >
                                Выйти
                            </li>
                        )}
                    </ul>
                </div>
            }
        >
            {children}
        </MobileLayout>
    );
};
