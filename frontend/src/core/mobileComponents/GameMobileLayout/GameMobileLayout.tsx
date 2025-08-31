// import { Chat } from 'core';
import { ChatToggler } from '../ChatToggler';
import { MobileLayout } from '../MobileLayout';
import { Message } from 'models';
import { RoomTimeConfig } from 'models/Room.models';
import {
    FC,
    PropsWithChildren,
    useCallback,
    useEffect,
    useMemo,
    useState,
} from 'react';
import { CloseSVG } from 'shared/icons';
// import { getMatchInfoTitle } from 'shared/utils/game.utils';
import styles from './GameMobileLayout.module.css';
import { Chat } from 'core/components';
import { getMatchInfoTitle } from 'utils/game.utils';
import { TimeConfig } from 'core/api';

export type GameMobileLayoutProps = {
    messages?: Message[];
    onSendMessage?: (message: string) => void;
    timeConfig?: TimeConfig;
};

export const GameMobileLayout: FC<PropsWithChildren<GameMobileLayoutProps>> = (
    props
) => {
    const {
        children,
        messages = [],
        onSendMessage = () => {},
        timeConfig,
    } = props;

    const [showNewMessage, setShowNewMessage] = useState(false);
    const [showSideBlock, setShowSideBlock] = useState(false);
    const [messagesCount, setMessagesCount] = useState<number>();

    useEffect(() => {
        if (
            messagesCount !== undefined &&
            messagesCount < messages.length &&
            !showSideBlock
        )
            setShowNewMessage(true);
        setMessagesCount(messages.length);
    }, [messages, showSideBlock, messagesCount]);

    const matchTitle = useMemo(
        () => (timeConfig ? getMatchInfoTitle(timeConfig) : 'Матч'),
        [timeConfig]
    );

    const handleSendMessage = useCallback(
        (message: Message) => {
            onSendMessage(message.content);
        },
        [onSendMessage]
    );

    const handleClickToggler = useCallback(() => {
        setShowNewMessage(false);
        setShowSideBlock(true);
    }, []);

    return (
        <MobileLayout
            showSide={showSideBlock}
            header={
                <div className={styles.header}>
                    <span>{matchTitle}</span>

                    <ChatToggler
                        showIndicate={showNewMessage}
                        onClick={handleClickToggler}
                    />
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
                    <Chat
                        fullName="Вы"
                        messages={messages}
                        onSendMessage={handleSendMessage}
                    />
                </div>
            }
        >
            {children}
        </MobileLayout>
    );
};
