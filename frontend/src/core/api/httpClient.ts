import axios from 'axios';
import { API_URLS } from './urls';

export const httpClient = axios.create({
    baseURL: API_URLS.base,
});
