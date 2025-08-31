import { FC, useCallback } from 'react';
import { ChatSVG } from 'shared/icons';
import styles from './ChatToggler.module.css';

export interface ChatTogglerProps {
    showIndicate: boolean;
    onClick: () => void;
}

export const ChatToggler: FC<ChatTogglerProps> = (props) => {
    const { showIndicate, onClick } = props;

    const handleClick = useCallback(() => {
        onClick();
    }, [onClick]);

    return (
        <div className={styles.chatToggler} onClick={handleClick}>
            {showIndicate && <div className={styles.indicator} />}
            <ChatSVG color="var(--color-grey-400)" />
        </div>
    );
};
