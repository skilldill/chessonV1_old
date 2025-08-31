import { Subject, Observable, map } from 'rxjs';
import { generate as uuid } from 'short-uuid';
import { PlayerDto } from '../players/dto';

export class RoomPlayer {
    private playerId: string;
    private playerNickname: string;
    private currentRating: string;
    private colorPlayer: string;
    private subject: Subject<any>;
    private playerCountry: string | undefined;

    constructor(nickname: string, rating: string, country?: string) {
        this.playerId = uuid();
        this.subject = new Subject();
        this.playerNickname = nickname;
        this.currentRating = rating;
        this.playerCountry = country;
    }

    get id() {
        return this.playerId;
    }

    set color(value: string) {
        this.colorPlayer = value;
    }

    get color() {
        return this.colorPlayer;
    }

    get nickname() {
        return this.playerNickname;
    }

    get rating() {
        return this.currentRating;
    }

    get country() {
        return this.playerCountry;
    }

    newMessage(data: any) {
        return this.subject.next(data);
    }

    subscribeToMessages(): Observable<any> {
        return this.subject.pipe(map((value) => ({ data: value })));
    }
}
