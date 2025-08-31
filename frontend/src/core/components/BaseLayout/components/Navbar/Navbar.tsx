import { FC, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar, Button, Dropdown, Skeleton } from 'shared/components';
import {
    BellSVG,
    ChatFilledSVG,
    QuestionCircleFilledSVG,
    SettingsSVG,
    SwordSVG,
} from 'shared/icons';
import { NavbarMenu } from '../NavbarMenu';
import styles from './Navbar.module.css';
import { MENU_ITEMS, ROUTE_NAMES } from 'constants/urls.consts';
import { useProfile } from 'core/context/Profile/useProfile';
import { ProfilePanel } from 'core/components/ProfilePanel';
import { RequestsList } from '../RequestsList';
import { OffersNewGameList } from '../OffersNewGameList';
import { NewMassgesList } from '../NewMassgesList';
import { useNotifications } from 'core/context/Notifications/useNotifications';

export const Navbar: FC = () => {
    const navigateTo = useNavigate();
    const { profile, logout, loading, friendsForApproves } = useProfile();
    const { offersNewGame, chatsMessages } = useNotifications();

    const profileControlsNavbar = useMemo(
        () =>
            profile ? (
                <div className={styles.navbarProfile}>
                    <Dropdown
                        strategy="hover"
                        top={40}
                        right={-79}
                        disable={offersNewGame.length === 0}
                        element={
                            <OffersNewGameList offersNewGame={offersNewGame} />
                        }
                    >
                        <button className={styles.iconButton}>
                            {offersNewGame.length > 0 && (
                                <div className={styles.requestIndicator} />
                            )}
                            <SwordSVG color="#3E3F4F" />
                        </button>
                    </Dropdown>

                    <Dropdown
                        strategy="hover"
                        top={40}
                        right={-79}
                        disable={chatsMessages.length === 0}
                        element={<NewMassgesList messages={chatsMessages} />}
                    >
                        <button className={styles.iconButton}>
                            {chatsMessages.length > 0 &&
                                !window.location.pathname.includes('chat') && (
                                    <div className={styles.requestIndicator} />
                                )}
                            <ChatFilledSVG color="#3E3F4F" />
                        </button>
                    </Dropdown>

                    <Dropdown
                        strategy="hover"
                        top={44}
                        right={-79}
                        disable={friendsForApproves.length === 0}
                        element={
                            <RequestsList
                                friendsApproves={friendsForApproves}
                            />
                        }
                    >
                        <button className={styles.iconButton}>
                            {friendsForApproves.length > 0 && (
                                <div className={styles.requestIndicator} />
                            )}
                            <BellSVG color="#3E3F4F" />
                        </button>
                    </Dropdown>

                    {/* <button className={styles.iconButton}>
                    <SettingsSVG color="#3E3F4F" />
                </button> */}

                    <Dropdown
                        top={40}
                        right={-79}
                        strategy="hover"
                        element={
                            <ProfilePanel profile={profile} onLogout={logout} />
                        }
                    >
                        <Avatar fullName={profile.nickname} />
                    </Dropdown>
                </div>
            ) : (
                <div className={styles.authControls}>
                    <div></div>

                    <button className={styles.iconButton}>
                        <QuestionCircleFilledSVG color="#3E3F4F" />
                    </button>

                    <Button
                        type="secondary"
                        fluid
                        size="s"
                        onClick={() =>
                            navigateTo(
                                ROUTE_NAMES.authorization.replace(
                                    ':formName',
                                    'login'
                                )
                            )
                        }
                    >
                        Войти
                    </Button>

                    {/* <Button
                    fluid
                    size="s"
                    onClick={() =>
                        navigateTo(
                            ROUTE_NAMES.authorization.replace(
                                ':formName',
                                'registration'
                            )
                        )
                    }
                >
                    Регистрация
                </Button> */}
                </div>
            ),
        [profile, friendsForApproves, offersNewGame, chatsMessages]
    );

    return (
        <div className={styles.navbar}>
            <div className={styles.navbarStart}>
                <div
                    className={styles.navbarLogo}
                    onClick={() => navigateTo(ROUTE_NAMES.base)}
                >
                    <div className={styles.logoIcon} />
                    <div className={styles.logoText} />
                </div>

                <NavbarMenu menuItems={MENU_ITEMS} />
            </div>

            {loading ? (
                <div className={styles.navbarProfile}>
                    <div></div>
                    <Skeleton
                        style={{ width: 40, height: 40, borderRadius: 12 }}
                    />
                    <Skeleton
                        style={{ width: 40, height: 40, borderRadius: 12 }}
                    />
                    <Skeleton
                        style={{ width: 40, height: 40, borderRadius: 40 }}
                    />
                </div>
            ) : (
                profileControlsNavbar
            )}
        </div>
    );
};
