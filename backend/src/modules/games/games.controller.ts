import { Controller, Get, Param } from '@nestjs/common';
import { Public } from 'src/decorators/public.decorator';
import { GamesService } from './games.service';

@Controller({
    path: '/api_v1/games',
})
export class GamesController {
    constructor(private gamesService: GamesService) {}

    @Public()
    @Get('/last_games')
    async getLastGames() {
        return this.gamesService.getLastGames();
    }

    @Public()
    @Get('/all_games')
    async getGamesAllGames() {
        return await this.gamesService.getGamesAllGames();
    }

    @Public()
    @Get('/count')
    async getGamesCount() {
        return await this.gamesService.getGamesCount();
    }

    @Public()
    @Get('/game/:id')
    async getGame(@Param('id') id: string) {
        return this.gamesService.getGameById(id);
    }

    @Public()
    @Get('/player_games/:nickname')
    async getPlayerGames(@Param('nickname') nickname: string) {
        return this.gamesService.getPlayerGames(nickname);
    }
}
