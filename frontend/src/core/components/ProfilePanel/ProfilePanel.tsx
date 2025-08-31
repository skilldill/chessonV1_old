import { FC, useCallback } from 'react';
import styles from './ProfilePanel.module.css';
import { PlayerDto } from 'core/api/PlayersApiService';
import { Avatar } from 'shared/components';
import {
    LocationMarkSVG,
    LogoutSVG,
    ProfileCircleSVG,
    QuestionCircleSVG,
    SettingsSVG,
} from 'shared/icons';
import { useNavigate } from 'react-router-dom';
import { ROUTE_NAMES } from 'constants/urls.consts';
import { getCountryDto } from 'utils/countries.utils';

export type ProfilePanelProps = {
    profile: PlayerDto;
    onLogout: () => void;
};

export const ProfilePanel: FC<ProfilePanelProps> = (props) => {
    const { profile, onLogout } = props;
    const navigateTo = useNavigate();

    const handleLogout = useCallback(() => {
        onLogout();
    }, [onLogout]);

    const openPlayerPage = useCallback(() => {
        navigateTo(ROUTE_NAMES.player.replace(':nickname', profile.nickname));
    }, [profile]);

    return (
        <div className={styles.profilePanel}>
            <div className={styles.avatarWrap}>
                <Avatar size={80} fullName={profile.nickname} />
            </div>

            <p className={styles.profileName}>{profile.nickname}</p>

            {profile.country?.length && (
                <div className={styles.profilePlace}>
                    <LocationMarkSVG color="var(--color-grey-500)" />
                    <p>{getCountryDto(profile.country)?.name}</p>
                </div>
            )}

            <ul className={styles.profileMenu}>
                <li className={styles.profileMenuItem} onClick={openPlayerPage}>
                    <ProfileCircleSVG color="var(--color-grey-800)" />
                    <p>Профиль</p>
                </li>
                {/* <li className={styles.profileMenuItem}>
                    <SettingsSVG color="var(--color-grey-800)" />
                    <p>Настройки</p>
                </li>
                <li className={styles.profileMenuItem}>
                    <QuestionCircleSVG color="var(--color-grey-800)" />
                    <p>Справка</p>
                </li> */}
                <li className={styles.profileMenuItem} onClick={handleLogout}>
                    <LogoutSVG color="var(--color-grey-800)" />
                    <p>Выйти</p>
                </li>
            </ul>
        </div>
    );
};
