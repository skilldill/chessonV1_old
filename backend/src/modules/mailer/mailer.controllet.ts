import { Controller, Get } from '@nestjs/common';
import { ChessonMailerService } from './mailer.service';
import { Public } from 'src/decorators/public.decorator';

@Controller('/api_v1/mailer')
export class ChessonMailerController {
    constructor(private mailerService: ChessonMailerService) {}

    @Public()
    @Get('/test')
    test() {
        this.mailerService.example();
    }
}
