import { Observable, Subject, map } from 'rxjs';

export class PlayersNotifyService {
    private playersMap: Map<string, Subject<any>>;

    constructor() {
        this.playersMap = new Map();
    }

    subscribeToNotifications(nickname: string): Observable<any> {
        const playerSubject = new Subject();
        this.playersMap.set(nickname, playerSubject);

        // setInterval(() => {
        //     playerSubject.next('NEXT');
        // }, 2000)

        return playerSubject.pipe(map((value) => ({ data: value })));
    }

    sendMessage(nickname: string, data: any) {
        try {
            const playerSubject = this.playersMap.get(nickname);
            if (!!playerSubject) playerSubject.next(data);
        } catch (error) {
            console.error(error);
        }
    }
}
