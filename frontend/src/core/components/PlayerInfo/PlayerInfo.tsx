import { FC, ReactNode, useCallback } from 'react';
import styles from './PlayerInfo.module.css';
import { Avatar, Tooltip } from 'shared/components';
import cn from 'classnames';
import { getCountryCSSclass, getCountryDto } from 'utils/countries.utils';

type PlayerInfoProps = {
    name: string;
    country?: string;
    rating?: string;
    large?: boolean;
    showRating?: boolean;
    controls?: (nickname: string) => ReactNode;
};

export const PlayerInfo: FC<PlayerInfoProps> = (props) => {
    const {
        name,
        rating,
        country,
        controls,
        large = false,
        showRating = true,
    } = props;

    return (
        <div className={cn(styles.playerInfo, { [styles.large]: large })}>
            <div className={styles.info}>
                <div className={styles.avatarWrap}>
                    <Avatar fullName={name} />
                    {!!country && (
                        <Tooltip
                            text={getCountryDto(country)?.name || ''}
                            correctLeft={28}
                        >
                            <div
                                className={cn([
                                    styles.avatarCountryFlag,
                                    getCountryCSSclass(country),
                                ])}
                            ></div>
                        </Tooltip>
                    )}
                </div>
                <div>
                    <p className={styles.playerName}>{name}</p>
                    {showRating && (
                        <p className={styles.playerRating}>
                            {rating || '1000?'}
                        </p>
                    )}
                </div>
            </div>

            <div
                className={styles.controls}
                onClick={(event) => event.stopPropagation()}
            >
                {controls?.(name)}
            </div>
        </div>
    );
};
