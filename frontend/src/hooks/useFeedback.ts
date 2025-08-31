import {
    ComplaintCreateDto,
    FeedbackApiService,
    FeedbackCreateDto,
} from 'core/api';
import { useCallback } from 'react';

export const useFeedback = () => {
    const sendFeedback = useCallback(async (data: FeedbackCreateDto) => {
        try {
            await FeedbackApiService.createFeedback(data);
        } catch (error) {
            console.error(error);
        }
    }, []);

    const sendComplaint = useCallback(async (data: ComplaintCreateDto) => {
        try {
            await FeedbackApiService.createComplaint(data);
        } catch (error) {
            console.error(error);
        }
    }, []);

    return {
        sendFeedback,
        sendComplaint,
    };
};
