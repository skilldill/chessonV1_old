import { StorageService } from 'core/services';
import { httpClient } from './httpClient';
import { API_URLS } from './urls';

export type FeedbackCreateDto = {
    nickname: string;
    content: string;
};

export type ComplaintCreateDto = {
    fromNickname: string;
    toNickname: string;
    reason: string;
};

export type FeedbackDto = {
    id: string;
    fromNickname: string;
    content: string;
    date: string;
    readed: string;
};

export type ComplaintDto = {
    id: string;
    fromNickname: string;
    toNickname: string;
    reason: string;
    readed: string;
    date: string;
};

export class FeedbackApiService {
    static createFeedback(data: FeedbackCreateDto): Promise<any> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.post(API_URLS.feedback, data, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
    }

    static createComplaint(data: ComplaintCreateDto): Promise<any> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.post(API_URLS.complaint, data, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
    }
}
