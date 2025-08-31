import { Module } from '@nestjs/common';
import { PlayersModule } from '../players';
import { RoomsModule } from '../rooms';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { FeedbackModule, FeedbackService } from '../feedback';

@Module({
    imports: [PlayersModule, RoomsModule, FeedbackModule],
    providers: [AdminService],
    controllers: [AdminController],
})
export class AdminModule {}
