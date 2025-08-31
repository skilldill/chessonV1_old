import { Body, Controller, Get, Param, Post, Request } from '@nestjs/common';
import { PlayersService } from '../players/players.service';
import { ChatsService } from './chats.service';
import { SendMessageDto } from './chats.types';

@Controller({
    path: '/api_v1/chats',
})
export class ChatsController {
    constructor(
        private chatsService: ChatsService,
        private playersService: PlayersService,
    ) {}

    @Get('/chat/:withPlayerId')
    async getChat(
        @Param('withPlayerId') withPlayerId: string,
        @Request() request: any,
    ) {
        const player =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );

        return await this.chatsService.getChat(player.id, withPlayerId);
    }

    @Post('/chat/send_message')
    async sendMessage(@Body() data: SendMessageDto) {
        this.chatsService.sendMessage(data);
    }
}
