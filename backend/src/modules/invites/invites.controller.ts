import {
    Body,
    Controller,
    Get,
    NotFoundException,
    Param,
    Post,
    Request,
} from '@nestjs/common';
import { Public } from 'src/decorators/public.decorator';
import { InvitesService } from './invites.service';
import { PlayersService } from '../players/players.service';

@Controller('/api_v1/invites')
export class InvitesController {
    constructor(
        private invitesService: InvitesService,
        private playersService: PlayersService,
    ) {}

    @Get('/')
    async getInvites(@Request() request: any) {
        const currentPlayer =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );
        if (!currentPlayer.isSuperuser) throw new NotFoundException();

        return await this.invitesService.getInvites();
    }

    @Post('/create')
    async createInvite(@Request() request: any) {
        const currentPlayer =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );
        if (!currentPlayer.isSuperuser) throw new NotFoundException();

        return await this.invitesService.createInvite();
    }

    /** Не использовать, потом удалить, будет использоваться только метод сервиса */
    @Public()
    @Post('/update')
    async updateInvite(@Body() data: { id: string; email: string }) {
        await this.invitesService.updateInvite(data.id, data.email);
    }

    @Public()
    @Get('/check_exist/:id')
    async checkExistInvite(@Param('id') id: string) {
        return await this.invitesService.checkExistInvite(id);
    }
}
