import { FC, useCallback, useEffect, useState } from 'react';
import styles from './PlayerSettingsPage.module.css';
import { useProfile } from 'core/context/Profile/useProfile';
import { useNavigate } from 'react-router-dom';
import { SettingsWallPapper } from './components';
import { Button, SuggestCountries } from 'shared/components';
import { ROUTE_NAMES } from 'constants/urls.consts';

export const PlayerSettingsPage: FC = () => {
    const { profile, updateProfile } = useProfile();
    const navigateTo = useNavigate();

    const [updates, setUpdates] = useState<any>({});

    const handleSelectCountry = useCallback((countryAlpha2: string) => {
        setUpdates((prevUpdates: any) => ({
            ...prevUpdates,
            country: countryAlpha2,
        }));
    }, []);

    const handleSave = useCallback(() => {
        if (!!profile) {
            updateProfile(updates, () => {
                navigateTo(
                    ROUTE_NAMES.player.replace(':nickname', profile.nickname)
                );
            });
        }
    }, [updates, profile]);

    useEffect(() => {
        if (!profile) navigateTo(ROUTE_NAMES.notFound);
    }, [profile]);

    return (
        <div className={styles.playerSettingsPage}>
            {!!profile && <SettingsWallPapper playerName={profile.nickname} />}

            <div className={styles.content}>
                <div className={styles.fieldsBlock}>
                    <SuggestCountries
                        onSelect={handleSelectCountry}
                        initialCountry={profile?.country}
                    />
                    <div className={styles.saveButtonWrap}>
                        <Button onClick={handleSave}>
                            Сохранить изменения
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
