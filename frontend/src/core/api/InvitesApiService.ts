import { StorageService } from 'core/services';
import { httpClient } from './httpClient';
import { API_URLS } from './urls';

export type InviteDto = {
    id: string;
    used: boolean;
    email?: string;
};

export class InvitesApiService {
    static getInvites(): Promise<{ data: InviteDto[] }> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.get(API_URLS.invites, {
            headers: { Authorization: `Bearer ${accessToken}` },
        });
    }

    static createInvite(): Promise<void> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.post(
            API_URLS.createInvite,
            {},
            {
                headers: { Authorization: `Bearer ${accessToken}` },
            }
        );
    }

    static checkExistInvite(inviteId: string): Promise<{ data: boolean }> {
        return httpClient.get(API_URLS.checkExistInvite + inviteId);
    }
}
