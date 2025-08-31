import { useCallback, useEffect, useState } from 'react';
import { useLoading } from './useLoading';
import {
    ChatDto,
    ChatsApiService,
    SendMessageDto,
} from 'core/api/ChatsApiService';
import { useProfile } from 'core/context/Profile/useProfile';
import { Message } from 'models';
import { mapChatMessageDtoToMessage } from 'utils/chats.utils';
import { useNotifications } from 'core/context/Notifications/useNotifications';

export const useChats = () => {
    const [currentChat, setCurrentChat] = useState<ChatDto>();
    const [currentChatMessages, setCurrentChatMessages] = useState<Message[]>(
        []
    );
    const { profile } = useProfile();
    const { chatsMessages } = useNotifications();

    const chatLoader = useLoading();

    useEffect(() => {
        if (!profile || !currentChat || chatsMessages.length === 0) return;

        const lastChatsMessage = chatsMessages[chatsMessages.length - 1];

        if (lastChatsMessage.chatId === currentChat.id) {
            const mapedFoundMessage = mapChatMessageDtoToMessage(
                lastChatsMessage,
                false
            );

            setCurrentChatMessages((prevMessages) => [
                ...prevMessages,
                mapedFoundMessage,
            ]);
        }
    }, [chatsMessages, profile, currentChat]);

    const fetchChat = useCallback(
        async (withPlayerId: string) => {
            chatLoader.startLoad();

            try {
                if (!!profile) {
                    const { data } = await ChatsApiService.getChat(
                        withPlayerId
                    );
                    setCurrentChat(data);
                    const mapedChatMessages = data.messages.map((message) =>
                        mapChatMessageDtoToMessage(
                            message,
                            profile.nickname === message.nickname
                        )
                    );
                    setCurrentChatMessages(mapedChatMessages);
                }
            } catch (error) {
                console.error(error);
            } finally {
                chatLoader.stopLoad();
            }
        },
        [profile]
    );

    const sendMessage = useCallback(async (messageData: SendMessageDto) => {
        try {
            await ChatsApiService.sendMessage(messageData);
            setCurrentChatMessages((prevMessages) => [
                ...prevMessages,
                {
                    content: messageData.content,
                    sender: { fullName: messageData.nickname },
                    selfMessage: true,
                },
            ]);
        } catch (error) {
            console.error(error);
        }
    }, []);

    return {
        fetchChat,
        sendMessage,
        currentChat,
        currentChatMessages,
    };
};
