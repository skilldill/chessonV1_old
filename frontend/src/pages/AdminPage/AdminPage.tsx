import { FC, useCallback } from 'react';
import styles from './AdminPage.module.css';
import { useInvites } from './hooks';
import { Button } from 'shared/components';
import cn from 'classnames';

export const AdminPage: FC = () => {
    const { invites, createInvite } = useInvites();

    const handleCopyLink = useCallback(async (inviteId: string) => {
        try {
            await navigator.clipboard.writeText(
                `${window.location.origin}/authorization/registration?invite=${inviteId}`
            );
        } catch (error) {
            console.error(error);
            alert('Ошибка при копировании ссылки, скопируйте ссылку вручную');
        }
    }, []);

    return (
        <div className={styles.adminPage}>
            <div className={styles.contentBlock}>
                <h1 className={styles.titleBlock}>Управление</h1>
                <div className={cn([styles.controls, styles.controlsEnd])}>
                    <Button size="s" onClick={createInvite}>
                        Создать инвайт
                    </Button>
                </div>
            </div>

            <div className={styles.contentBlock}>
                <h1 className={styles.titleBlock}>Приглашения</h1>

                <div className={styles.controls}>
                    <h3>Кол. приглашений: {invites.length}</h3>
                </div>

                <div className={styles.table}>
                    <div className={styles.tableHeader}>
                        <div className={styles.tableRow}>
                            <div className={styles.tableCell}>
                                <span>ID</span>
                            </div>
                            <div className={styles.tableCell}>
                                <span>Активен</span>
                            </div>
                            <div className={styles.tableCell}>
                                <span>Email</span>
                            </div>
                            <div className={styles.tableCell}>
                                <span>Действия</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.tableBody}>
                        {invites.map((invite) => (
                            <div className={styles.tableRow} key={invite.id}>
                                <div className={styles.tableCell}>
                                    <span>{invite.id}</span>
                                </div>
                                <div className={styles.tableCell}>
                                    <span>{invite.used ? 'Нет' : 'Да'}</span>
                                </div>
                                <div className={styles.tableCell}>
                                    <span>{invite.email}</span>
                                </div>

                                <div
                                    className={cn([
                                        styles.tableCell,
                                        styles.tableCellControls,
                                    ])}
                                >
                                    <Button
                                        size="s"
                                        type="ghost"
                                        onClick={() =>
                                            handleCopyLink(invite.id)
                                        }
                                    >
                                        Копировать
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
