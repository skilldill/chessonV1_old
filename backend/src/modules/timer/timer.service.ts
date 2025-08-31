import { Injectable } from '@nestjs/common';
import { Interval } from '@nestjs/schedule';

@Injectable()
export class TimerService {
    @Interval(1000)
    handleTimer(onTimer?: () => void) {
        if (!!onTimer) onTimer();
    }
}
