import {
    Controller,
    Get,
    Param,
    Post,
    Request,
    Body,
    Sse,
} from '@nestjs/common';
import { PlayersService } from './players.service';
import { Public } from 'src/decorators/public.decorator';
import { OfferNewGameDto } from './players.types';

@Controller({
    path: '/api_v1/players',
})
export class PlayersController {
    constructor(private playersService: PlayersService) {}

    @Public()
    @Get()
    async getPlayers() {
        return this.playersService.getPlayers();
    }

    @Public()
    @Get('/@/:nickname')
    async getPlayerByNickname(@Param('nickname') nickname: string) {
        const player = await this.playersService.getPlayerByNickname(nickname);
        return player;
    }

    @Public()
    @Get('/friends/:nickname')
    async getPlayerFriends(@Param('nickname') nickname: string) {
        return await this.playersService.getPlayerFriendsByNickname(nickname);
    }

    @Get('/friends_in_approve_list')
    async getPlayerApproveList(@Request() request: any) {
        const player =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );
        return await this.playersService.getPlayerApproveList(player.nickname);
    }

    @Get('/current')
    async getCurrentPlayer(@Request() request: any) {
        return this.playersService.getCurrentPlayerByHeaderAuthorization(
            request.headers,
        );
    }

    @Post('/current')
    async updateCurrentPlayer(@Request() request: any, @Body() data: any) {
        this.playersService.updateCurrent(request.headers, data);
    }

    @Public()
    @Get('/check_exist_email/:email')
    async checkExistEmail(@Param('email') email: string) {
        return await this.playersService.checkExistPlayerWithEmail(email);
    }

    @Post('/invite_to_friends')
    async inviteToFriends(
        @Body() body: { nickname: string },
        @Request() request: any,
    ) {
        const player =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );

        return await this.playersService.inviteToFriends(
            player.nickname,
            body.nickname,
        );
    }

    @Post('/remove_invite_to_friends')
    async removeInviteToFriends(
        @Body() body: { nickname: string },
        @Request() request: any,
    ) {
        const player =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );

        return await this.playersService.removeInviteToFriend(
            player.nickname,
            body.nickname,
        );
    }

    @Post('/remove_approve_to_friends')
    async removeApproveToFriends(
        @Body() body: { nickname: string },
        @Request() request: any,
    ) {
        const player =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );

        return await this.playersService.removeApproveToFriend(
            player.nickname,
            body.nickname,
        );
    }

    @Post('/remove_friend')
    async removeFriend(
        @Body() body: { nickname: string },
        @Request() request: any,
    ) {
        const player =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );

        return await this.playersService.removeFriend(
            player.nickname,
            body.nickname,
        );
    }

    @Get('/check_in_friends/:nickname')
    async checkInFriends(
        @Param('nickname') nickname: string,
        @Request() request: any,
    ) {
        const player =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );

        return await this.playersService.checkInFriends(
            player.nickname,
            nickname,
        );
    }

    @Get('/check_friend_in_wait_list/:nickname')
    async checkFriendInWaitList(
        @Param('nickname') nickname: string,
        @Request() request: any,
    ) {
        const player =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );

        return await this.playersService.checkFriendInWaitList(
            player.nickname,
            nickname,
        );
    }

    @Get('/friends_approve_list')
    async getFriendsApproveList(@Request() request: any) {
        const player =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );

        return await this.playersService.getFriendsApproveList(player.nickname);
    }

    @Public()
    @Sse('/notification/:nickname')
    sse(@Param('nickname') nickname: string) {
        return this.playersService.subscribeToNotification(nickname);
    }

    @Public()
    @Post('/offer_new_game')
    async sendOfferToNewGame(
        @Request() request: any,
        @Body() data: OfferNewGameDto,
    ) {
        return this.playersService.sendInviteToMatch(request.headers, data);
    }
}
