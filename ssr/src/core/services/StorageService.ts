export class StorageService {
  static saveAccessToken(token: string) {
    localStorage.setItem('accessToken', token);
  }

  static getAccessToken() {
    return localStorage.getItem('accessToken');
  }

  static removeAccessToken() {
    localStorage.removeItem('accessToken');
  }

  static saveTimeConfigForRoom(time: number, timeAdd: number) {
    localStorage.setItem('timeConfigForRoom', JSON.stringify([time, timeAdd]));
  }

  static getTimeConfigForRoom() {
    const savedConfig = localStorage.getItem('timeConfigForRoom');

    if (!savedConfig) return undefined;

    const parsedConfig = JSON.parse(savedConfig);

    return { time: parsedConfig[0], timeAdd: parsedConfig[1] };
  }

  /**
   * Записывает открытый в данный момент рейтинг
   * чтобы в дальнейшем тпользователь открывал страницу
   * с последним открытым рейтингом
   */
  static setLastOpenedRatingInChart(openedRating: string) {
    localStorage.setItem('openedRatingInChart', openedRating);
  }

  static getLastOpenedRatingInChart() {
    return localStorage.getItem('openedRatingInChart');
  }
}
