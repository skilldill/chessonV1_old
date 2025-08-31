import { StorageService } from 'core/services';
import { PlayerDto } from './PlayersApiService';
import { httpClient } from './httpClient';
import { API_URLS } from './urls';

export type LoginDto = {
    email: string;
    password: string;
};

export type CreatePlayerDto = {
    firstname: string;
    lastname: string;
    nickname: string;
    email: string;
    password: string;
};

export type RecoveryPasswordDto = {
    token: string;
    password: string;
};

export class AuthApiService {
    static login(data: LoginDto): Promise<{ data: { accessToken: string } }> {
        return httpClient.post(API_URLS.login, data);
    }

    static registration(
        data: CreatePlayerDto
    ): Promise<{ data: { accessToken: string } }> {
        return httpClient.post(API_URLS.registration, data);
    }

    static logout(): Promise<any> {
        const accessToken = StorageService.getAccessToken();

        if (!accessToken) return Promise.reject('Авторизуйтесь');

        return httpClient.post(
            API_URLS.logout,
            {},
            {
                headers: { Authorization: `Bearer ${accessToken}` },
            }
        );
    }

    static createRecoveryPasswordToken(email: string): Promise<any> {
        return httpClient.post(API_URLS.startRecoveryPassword, { email });
    }

    static checkExistRecoveryPasswordToken(
        token: string
    ): Promise<{ data: boolean }> {
        return httpClient.post(API_URLS.checkExistRecoveryPasswordToken, {
            token,
        });
    }

    static recoveryPassword(data: RecoveryPasswordDto): Promise<any> {
        return httpClient.post(API_URLS.recoveryPassword, data);
    }
}
