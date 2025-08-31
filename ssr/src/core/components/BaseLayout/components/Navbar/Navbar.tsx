import { FC, useMemo } from 'react';
import { Avatar, Button, Dropdown, Skeleton } from 'shared/components';
import {
  BellSVG,
  ChatFilledSVG,
  QuestionCircleFilledSVG,
  SwordSVG,
} from 'shared/icons';
import { NavbarMenu } from '../NavbarMenu';
import styles from './Navbar.module.css';
import { MENU_ITEMS, ROUTE_NAMES } from 'constants/urls.consts';
import { ProfilePanel } from 'core/components/ProfilePanel';
import { RequestsList } from '../RequestsList';
import { OffersNewGameList } from '../OffersNewGameList';
import { NewMassgesList } from '../NewMassgesList';
import { useNavigate } from '@tramvai/module-router';
import { useProfile } from 'hooks/useProfile';
import { useNotifications } from 'hooks/useNotifications';

export const Navbar: FC = () => {
  const navigateTo = useNavigate();
  const { profile, logout, loading, friendsForApprovers } = useProfile();
  const { offersNewGame, chatsMessages } = useNotifications();

  const hasNewGame = useMemo(() => offersNewGame.length > 0, [offersNewGame]);
  const hasNewFriendsForApprovers = useMemo(() => friendsForApprovers.length > 0, [friendsForApprovers]);
  const hasChatsMessages = useMemo(() => chatsMessages.length > 0, [chatsMessages]);

  const profileControlsNavbar = useMemo(
    () =>
      profile ? (
        <div className={styles.navbarProfile}>
          {hasNewGame ? (
            <Dropdown
              strategy="hover"
              top={40}
              right={-79}
              disable={offersNewGame.length === 0}
              element={<OffersNewGameList offersNewGame={offersNewGame} />}
            >
              <button className={styles.iconButton}>
                <div className={styles.requestIndicator} />
                <SwordSVG color="#3E3F4F" />
              </button>
            </Dropdown>
          ) : <div/>}

          {hasChatsMessages ? (
            <Dropdown
              strategy="hover"
              top={40}
              right={-79}
              disable={chatsMessages.length === 0}
              element={<NewMassgesList messages={chatsMessages} />}
            >
              <button className={styles.iconButton}>
                {!window.location.pathname.includes('chat') && (
                  <div className={styles.requestIndicator} />
                )}
                <ChatFilledSVG color="#3E3F4F" />
              </button>
            </Dropdown>
          ) : <div/>}

          {hasNewFriendsForApprovers ? (
            <Dropdown
              strategy="hover"
              top={44}
              right={-79}
              disable={friendsForApprovers.length === 0}
              element={<RequestsList friendsApproves={friendsForApprovers} />}
            >
              <button className={styles.iconButton}>
                <div className={styles.requestIndicator} />
                <BellSVG color="#3E3F4F" />
              </button>
            </Dropdown>
          ) : <div/>}

          {/* <button className={styles.iconButton}>
                    <SettingsSVG color="#3E3F4F" />
                </button> */}

          <Dropdown
            top={40}
            right={-79}
            strategy="hover"
            element={<ProfilePanel profile={profile} onLogout={logout} />}
          >
            <Avatar
              fullName={profile.nickname}
              link={ROUTE_NAMES.player.replace(':nickname', profile.nickname)}
            />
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
                ROUTE_NAMES.authorization.replace(':formName', 'login')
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
    [profile, friendsForApprovers, offersNewGame, chatsMessages]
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
          <Skeleton style={{ width: 40, height: 40, borderRadius: 12 }} />
          <Skeleton style={{ width: 40, height: 40, borderRadius: 12 }} />
          <Skeleton style={{ width: 40, height: 40, borderRadius: 40 }} />
        </div>
      ) : (
        profileControlsNavbar
      )}
    </div>
  );
};
