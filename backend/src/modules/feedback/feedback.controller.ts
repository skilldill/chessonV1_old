import { Body, Controller, Post } from '@nestjs/common';
import { ComplaintCreateDto, FeedbackCreateDto } from './feedback.types';
import { FeedbackService } from './feedback.service';

@Controller({
    path: '/api_v1/feedback',
})
export class FeedbackController {
    constructor(private feedbackService: FeedbackService) {}

    @Post('/')
    async createFeedback(@Body() data: FeedbackCreateDto) {
        this.feedbackService.createFeedback(data);
    }

    @Post('/complaint')
    async createComplaint(@Body() data: ComplaintCreateDto) {
        this.feedbackService.createComplaint(data);
    }
}
