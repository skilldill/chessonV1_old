import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import styles from './PlayerPage.module.css';
import { usePlayers } from 'hooks/usePlayers';
import {
  FriendsList,
  PlayerGamesList,
  PlayerGroupsList,
  PlayerPageControls,
  RatingsChart,
  WallPapper,
} from './components';
import cn from 'classnames';
import { Avatar, Skeleton } from 'shared/components';
import { AddFriendSVG, LocationMarkSVG, Times12SVG } from 'shared/icons';
import { useGames } from 'hooks';
import { getCountryDto } from 'utils/countries.utils';
import { getCountryCSSclass } from 'utils/countries.utils';
import { useRoute } from '@tramvai/module-router';
import { useProfile } from 'hooks/useProfile';
import { PlayerPageControlsSkeleton } from './components/PlayerPageControlsSkeleton';
import { NotFoundPage } from 'screens/NotFoundPage';

export const PlayerPage: FC = () => {
  const route = useRoute();
  const { nickname } = route.params;
  const { profile, friendsForApprovers } = useProfile();
  const { games, fetchPlayerGames, gamesLoading } = useGames();
  const {
    fetchPlayer,
    player,
    friends,
    fetchFriends,
    friendsLoading,
    isFriend,
    inviteToFriends,
    removeInviteToFriends,
    removeApproveToFriends,
    inWaitListToFriends,
    removeFriend,
    friendsManipulationLoading,
    playerSearchTried,
  } = usePlayers();

  const [frinedsTabName, setFriendsTabName] = useState('friends');

  useEffect(() => {
    if (nickname) {
      setFriendsTabName('friends');
      fetchPlayer(nickname);
      fetchFriends(nickname);
      fetchPlayerGames(nickname);
    }
  }, [nickname]);

  const playerCountry = useMemo(() => {
    if (!!player && !!player.country) {
      const countryDto = getCountryDto(player.country);
      return countryDto?.name;
    }

    return undefined;
  }, [player]);

  const handleChangeTabsFriendsList = useCallback((tabName: string) => {
    setFriendsTabName(tabName);
  }, []);

  if (playerSearchTried && !player)
    return <NotFoundPage title="Игрок не найден 🤷‍♀️" />

  return (
    <div className={styles.playerPage} key={nickname}>
      <WallPapper playerName={nickname || ''} />
      <div className={styles.infoContent}>
        <div className={cn(['roundedBlockWithShadow', styles.friendsBlock])}>
          <div className={styles.playerCard}>
            <div className={styles.avatarWrap}>
              <Avatar fullName={player?.nickname} size={100} />
              {!!playerCountry && (
                <div
                  className={cn([
                    styles.avatarCountryFlag,
                    getCountryCSSclass(player!.country),
                  ])}
                ></div>
              )}
            </div>

            {!!player ? (
              <p className={styles.playerCardName}>{player?.nickname}</p>
            ) : (
              <Skeleton
                style={{
                  width: 100,
                  height: 26,
                  marginBottom: 4,
                  borderRadius: 4,
                }}
              />
            )}

            {!!player ? (
              <div className={styles.country}>
                <LocationMarkSVG color="var(--color-grey-500)" />
                <p>{!!playerCountry ? playerCountry : 'Не указано'}</p>
              </div>
            ) : (
              <Skeleton
                style={{
                  width: 130,
                  height: 24,
                  marginBottom: 14,
                  borderRadius: 4,
                }}
              />
            )}

            {!!player ? (
              <PlayerPageControls
                player={player}
                currentPlayer={profile}
                isFriend={isFriend}
                inWaitListToFriends={inWaitListToFriends}
                inviteToFriends={inviteToFriends}
                removeInviteToFriends={removeInviteToFriends}
                removeFriend={removeFriend}
                onChangeFriendsTabNames={handleChangeTabsFriendsList}
                showMarkForApprovesTab={friendsForApprovers.length > 0}
                friendsManipulationLoading={friendsManipulationLoading}
              />
            ) : (
              <PlayerPageControlsSkeleton />
            )}
          </div>

          {frinedsTabName === 'friends' ? (
            <FriendsList friends={friends} loading={friendsLoading} />
          ) : (
            <FriendsList
              title="Заявки"
              friends={friendsForApprovers}
              loading={friendsLoading}
              itemControls={(playerNickname) => (
                <div className={styles.approveItemControsl}>
                  <AddFriendSVG
                    color="var(--color-blue-700)"
                    onClick={() => inviteToFriends(playerNickname)}
                  />
                  <Times12SVG
                    color="var(--color-blue-700)"
                    onClick={() => removeApproveToFriends(playerNickname)}
                  />
                </div>
              )}
            />
          )}
        </div>

        <div className={cn(['roundedBlockWithShadow', styles.ratingsBlock])}>
          {player && <RatingsChart rating={player.rating} />}
        </div>

        <div className={cn(['roundedBlockWithShadow', styles.gamesBlock])}>
          <PlayerGamesList loading={gamesLoading} games={games} />
        </div>

        <div className={cn(['roundedBlockWithShadow', styles.groupsBlock])}>
          <PlayerGroupsList groups={[]} />
        </div>
      </div>
    </div>
  );
};
