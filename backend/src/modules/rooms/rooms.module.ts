import { Module } from '@nestjs/common';
import { QueueModule, QueueService } from '../queue';
import { TimerModule, TimerService } from '../timer';
import { RoomsController } from './rooms.controller';
import { RoomsService } from './rooms.service';
import { PlayersModule } from '../players';
import { GamesModule } from '../games';

@Module({
    imports: [QueueModule, TimerModule, PlayersModule, GamesModule],
    controllers: [RoomsController],
    providers: [RoomsService, QueueService, TimerService],
})
export class RoomsModule {}
