import { FC, useCallback, useMemo, useState } from 'react';
import { CurrentPlayerDto, PlayerDto } from 'core/api/PlayersApiService';
import { Button, Dropdown, Modal, TabButtons } from 'shared/components';
import { ROUTE_NAMES } from 'constants/urls.consts';
import {
    PlusCircleFilledSVG,
    PenSVG,
    SwordSVG,
    MoreSVG,
    MessageFilledSVG,
} from 'shared/icons';
import { useNavigate } from 'react-router-dom';
import styles from './PlayerPageControls.module.css';
import { GameWithFriend } from 'pages/Main/components/GameWithFriend';
import { useRoom } from 'hooks';
import { ComplaintForm } from '../ComplaintForm';

export interface PlayerPageControlsProps {
    player?: PlayerDto;
    currentPlayer?: CurrentPlayerDto;
    isFriend?: boolean;
    inWaitListToFriends?: boolean;
    showMarkForApprovesTab?: boolean;
    inviteToFriends: (nickname: string) => void;
    removeInviteToFriends: (nickname: string) => void;
    removeFriend: (nickname: string) => void;
    onChangeFriendsTabNames: (tabName: string) => void;
    friendsManipulationLoading?: boolean;
}

export const PlayerPageControls: FC<PlayerPageControlsProps> = (props) => {
    const {
        player,
        currentPlayer,
        inviteToFriends,
        isFriend,
        inWaitListToFriends,
        onChangeFriendsTabNames,
        friendsManipulationLoading,
        removeInviteToFriends,
        showMarkForApprovesTab,
        removeFriend,
    } = props;
    const navigateTo = useNavigate();
    const { createRoom } = useRoom();

    const [showCreateGame, setShowCreateGame] = useState(false);
    const [showComplaintForm, setShowComplaintForm] = useState(false);

    const handleInviteToFriends = useCallback(() => {
        if (!!player) inviteToFriends(player.nickname);
    }, [player, inviteToFriends]);

    const handleRemoveInviteToFriends = useCallback(() => {
        if (!!player) removeInviteToFriends(player.nickname);
    }, [player, removeInviteToFriends]);

    const handleRemoveFriend = useCallback(() => {
        !!player && removeFriend(player.nickname);
    }, [player]);

    const tabItems = useMemo(
        () => [
            { text: 'Мои друзья', tabName: 'friends' },
            {
                text: 'Заявки',
                tabName: 'friendsInvites',
                marked: showMarkForApprovesTab,
            },
        ],
        [showMarkForApprovesTab]
    );

    const handleChangeFriendsTabName = useCallback((tabData: any) => {
        onChangeFriendsTabNames(tabData.tabName);
    }, []);

    const handleSendMatch = useCallback(
        (time: number, timeAdd: number) => {
            if (!!player) {
                createRoom({ time, timeAdd }, player.nickname);
            }
        },
        [player]
    );

    const getMoreItems = useCallback(
        () =>
            !!player
                ? [
                      {
                          text: 'Пожаловаться',
                          onClick: () => setShowComplaintForm(true),
                      },
                      // TODO: разблокировать с добавлением функционала
                      //   {
                      //       text: 'Пожаловаться',
                      //       onClick: () => console.log(player.nickname),
                      //   },
                      //   {
                      //       text: 'Заблокировать',
                      //       onClick: () => console.log(player.nickname),
                      //   },
                  ]
                : [],
        [player]
    );

    const handleOpenChatWithPlayer = useCallback(() => {
        if (!!player) {
            navigateTo(ROUTE_NAMES.chat.replace(':withPlayerId', player.id));
        }
    }, [player]);

    const topControls = useMemo(() => {
        if (player?.id !== currentPlayer?.id)
            return (
                <Button
                    fluid
                    icon={<SwordSVG color="#fff" />}
                    onClick={() => {
                        setShowCreateGame(true);
                    }}
                >
                    Предложить игру
                </Button>
            );

        return (
            <Button
                fluid
                icon={<PenSVG color="#fff" />}
                onClick={() => navigateTo(ROUTE_NAMES.settings)}
            >
                Редактировать профиль
            </Button>
        );
    }, [player, currentPlayer]);

    const bottomControls = useMemo(() => {
        if (player?.id !== currentPlayer?.id)
            return (
                <div className={styles.playerControlsRow}>
                    {inWaitListToFriends ? (
                        <Button
                            fluid
                            type="secondary"
                            onClick={handleRemoveInviteToFriends}
                            loading={friendsManipulationLoading}
                        >
                            Отменить заявку
                        </Button>
                    ) : isFriend ? (
                        <Button
                            fluid
                            type="secondary"
                            icon={
                                <MessageFilledSVG color="var(--color-grey-800)" />
                            }
                            onClick={handleOpenChatWithPlayer}
                        >
                            Сообщение
                        </Button>
                    ) : (
                        <Button
                            fluid
                            type="secondary"
                            icon={
                                <PlusCircleFilledSVG color="var(--color-grey-800)" />
                            }
                            onClick={handleInviteToFriends}
                            loading={friendsManipulationLoading}
                        >
                            Добавить в друзья
                        </Button>
                    )}

                    <Dropdown
                        strategy="click"
                        items={
                            isFriend
                                ? [
                                      ...getMoreItems(),
                                      {
                                          text: 'Удалить из друзей',
                                          onClick: handleRemoveFriend,
                                      },
                                  ]
                                : getMoreItems()
                        }
                    >
                        <Button fluid type="secondary" style={{ padding: 0 }}>
                            <MoreSVG color="var(--color-grey-800)" />
                        </Button>
                    </Dropdown>
                </div>
            );

        return (
            <div className={styles.currentPlayerControlsRow}>
                <TabButtons
                    items={tabItems}
                    onChange={handleChangeFriendsTabName}
                />
            </div>
        );
    }, [player, currentPlayer, inWaitListToFriends, isFriend, tabItems]);

    return (
        <>
            <div className={styles.playerPageControls}>
                <div className={styles.controlsRow}>{topControls}</div>
                <div className={styles.controlsRow}>{bottomControls}</div>
            </div>

            <Modal
                show={showCreateGame}
                onClose={() => {
                    setShowCreateGame(false);
                }}
            >
                <GameWithFriend onCreate={handleSendMatch} />
            </Modal>

            <Modal
                show={showComplaintForm}
                onClose={() => setShowComplaintForm(false)}
            >
                <ComplaintForm
                    fromNickname={currentPlayer?.nickname || 'Аноним'}
                    toNickname={player?.nickname || ''}
                    onClose={() => setShowComplaintForm(false)}
                />
            </Modal>
        </>
    );
};
