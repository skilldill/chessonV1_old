import { Module } from '@nestjs/common';
import { ChessonMailerService } from './mailer.service';
import { ChessonMailerController } from './mailer.controllet';

@Module({
    providers: [ChessonMailerService],
    exports: [ChessonMailerService],
    controllers: [ChessonMailerController],
})
export class ChessonMailerModule {}
