import { Message } from 'models';
import {
    FC,
    FormEvent,
    ReactNode,
    useCallback,
    useEffect,
    useRef,
    useState,
} from 'react';
import { ChatMessage, Quicks } from './components';
import { ArrowUpSVG, SmileSVG } from 'shared/icons';
import { QUICKS } from './Chat.consts';
import cn from 'classnames';
import styles from './Chat.module.css';
import { checkShowAvatarMessage } from './Chat.utils';
import EmojiPicker, { EmojiClickData } from 'emoji-picker-react';
import { PlayerDto } from 'core/api/PlayersApiService';

interface ChatProps {
    fullName: string;
    messages: Message[];
    onSendMessage: (message: Message) => void;
    hideQuicks?: boolean;
    inputRightControl?: ReactNode;
    player?: PlayerDto;
}

export const Chat: FC<ChatProps> = (props) => {
    const {
        messages,
        fullName,
        onSendMessage,
        hideQuicks = false,
        inputRightControl,
    } = props;
    const messagesListRef = useRef<HTMLDivElement>(null);

    const [messageValue, setMessageValue] = useState('');
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const inputRef = useRef<HTMLInputElement>(null);

    const sendMessage = useCallback(() => {
        setShowEmojiPicker(false);

        setMessageValue((prevValue) => {
            if (prevValue.length > 0)
                onSendMessage({
                    content: prevValue,
                    selfMessage: true,
                    sender: { fullName },
                });

            return '';
        });
    }, [onSendMessage, fullName]);

    const handleSendMessage = useCallback(
        (event: FormEvent) => {
            event.preventDefault();
            sendMessage();
        },
        [sendMessage]
    );

    const handleSelectEmoji = useCallback(
        (emojiData: EmojiClickData) => {
            setMessageValue((prevValue) => prevValue + emojiData.emoji);

            if (inputRef && inputRef.current) {
                inputRef.current.focus();
            }
        },
        [inputRef]
    );

    const toggleEmojiPicker = () => {
        setShowEmojiPicker((prev) => !prev);
    };

    const handleInput = useCallback((value: string) => {
        setMessageValue(value);
    }, []);

    const handleSelectQuick = useCallback(
        (value: string) => {
            onSendMessage({
                content: value,
                selfMessage: true,
                sender: { fullName },
            });
        },
        [onSendMessage, fullName]
    );

    useEffect(() => {
        if (!!messagesListRef.current) {
            messagesListRef.current.scrollTop =
                messagesListRef.current.scrollHeight;
        }
    }, [messagesListRef, messages]);

    return (
        <div className={styles.chat} onClick={() => setShowEmojiPicker(false)}>
            <div
                className={cn([styles.messagesList, 'scrollbar'])}
                ref={messagesListRef}
            >
                {messages.length === 0 && (
                    <div className={styles.empty}>
                        <em>Сообщений нет</em>
                    </div>
                )}

                {messages.map((message, i) => (
                    <ChatMessage
                        key={i}
                        data={message}
                        side={message.selfMessage ? 'right' : 'left'}
                        // Если несколько сообщений от одного пользователя, то не показывать его имя
                        // TODO: в дальнейшем вернуть id пользака
                        hideAvatar={
                            !!messages[i - 1] &&
                            checkShowAvatarMessage(messages[i - 1], messages[i])
                        }
                    />
                ))}
            </div>

            {showEmojiPicker && (
                <div
                    className={styles.emojiPickerWrap}
                    onClick={(event) => {
                        event.stopPropagation();
                    }}
                >
                    <EmojiPicker
                        width="100%"
                        height="100%"
                        searchDisabled
                        previewConfig={{ showPreview: false }}
                        onEmojiClick={handleSelectEmoji}
                    />
                </div>
            )}

            <div className={styles.chatControls}>
                <form className={styles.chatForm} onSubmit={handleSendMessage}>
                    <input
                        ref={inputRef}
                        type="text"
                        className={styles.chatInput}
                        value={messageValue}
                        onInput={(event) =>
                            handleInput(event.currentTarget.value)
                        }
                        placeholder="Сообщение..."
                    />

                    <button
                        className={styles.sendButton}
                        type="submit"
                        onClick={sendMessage}
                    >
                        <ArrowUpSVG />
                    </button>

                    {inputRightControl && (
                        <div
                            className={styles.inputRightControl}
                            onClick={(event) => {
                                event.stopPropagation();
                            }}
                        >
                            {inputRightControl}
                        </div>
                    )}

                    <div
                        className={styles.emoji}
                        onClick={(event) => {
                            event.stopPropagation();
                        }}
                    >
                        <SmileSVG
                            color="var(--color-grey-500)"
                            onClick={toggleEmojiPicker}
                        />
                    </div>
                </form>

                {!hideQuicks && (
                    <Quicks items={QUICKS} onSelect={handleSelectQuick} />
                )}
            </div>
        </div>
    );
};
