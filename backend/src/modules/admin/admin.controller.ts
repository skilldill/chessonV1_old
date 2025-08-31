import { Controller, Get, NotFoundException, Request } from '@nestjs/common';
import { PlayersService } from '../players/players.service';
import { FeedbackService } from '../feedback';

@Controller({
    path: '/api_v1/kar',
})
export class AdminController {
    constructor(
        private playersService: PlayersService,
        private feedbackService: FeedbackService,
    ) {}

    @Get('/feedbacks')
    async getFeedbacks(@Request() request: any) {
        const currentPlayer =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );
        if (!currentPlayer.isSuperuser) throw new NotFoundException();

        return await this.feedbackService.getFeedbacks();
    }

    @Get('/complaints')
    async getCompolaints(@Request() request: any) {
        const currentPlayer =
            await this.playersService.getCurrentPlayerByHeaderAuthorization(
                request.headers,
            );
        if (!currentPlayer.isSuperuser) throw new NotFoundException();

        return await this.feedbackService.getComplaints();
    }
}
