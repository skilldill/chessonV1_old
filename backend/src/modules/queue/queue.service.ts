import { Injectable } from '@nestjs/common';
import { Room } from '../rooms/room.entitie';

Injectable();
export class QueueService {
    private queueRoomsMap: Record<string, Room[]>;
    private queueRoomsWithRatingsMap: Record<string, Room[]>;

    constructor() {
        this.queueRoomsMap = {};
        this.queueRoomsWithRatingsMap = {};
    }

    // Работа с комнатами для не авторизованных пользователей
    getQueueLength(time: number, timeAdd: number) {
        const queueKey = this.getQueueKey(time, timeAdd);
        if (!this.queueRoomsMap[queueKey]) return 0;
        return this.queueRoomsMap[queueKey].length;
    }

    addRoomInQueue(room: Room) {
        const queueKey = this.getQueueKey(
            room.timeConfig.time,
            room.timeConfig.timeAdd,
        );

        // Если массив комнат пуст, то создаем его
        if (!this.queueRoomsMap[queueKey]) this.queueRoomsMap[queueKey] = [];

        this.queueRoomsMap[queueKey].push(room);
    }

    // Получение комнаты для различных проверок
    getFirstRoom(time: number, timeAdd: number): Room {
        const queueKey = this.getQueueKey(time, timeAdd);
        return this.queueRoomsMap[queueKey][0];
    }

    takeFirstRoom(time: number, timeAdd: number): Room {
        const queueKey = this.getQueueKey(time, timeAdd);
        return this.queueRoomsMap[queueKey].shift();
    }

    removeRoomFromQueue(time: number, timeAdd: number) {
        // TODO: Переделать на настоящее удаление комнаты из очереди
        // Пока что это тоже самое что и получение комнаты из очереди
        this.takeFirstRoom(time, timeAdd);
    }

    // Работа с комнатами для авторизованных пользователей
    getQueueWithRatingsLength(time: number, timeAdd: number) {
        const queueKey = this.getQueueKey(time, timeAdd);
        if (!this.queueRoomsWithRatingsMap[queueKey]) return 0;
        return this.queueRoomsWithRatingsMap[queueKey].length;
    }

    addRoomInQueueWithRatings(room: Room) {
        const queueKey = this.getQueueKey(
            room.timeConfig.time,
            room.timeConfig.timeAdd,
        );

        // Если массив комнат пуст, то создаем его
        if (!this.queueRoomsWithRatingsMap[queueKey])
            this.queueRoomsWithRatingsMap[queueKey] = [];

        this.queueRoomsWithRatingsMap[queueKey].push(room);
    }

    // Получение комнаты для различных проверок
    getFirstRoomWithRatings(time: number, timeAdd: number): Room {
        const queueKey = this.getQueueKey(time, timeAdd);
        return this.queueRoomsWithRatingsMap[queueKey][0];
    }

    takeFirstRoomWithRatings(time: number, timeAdd: number): Room {
        const queueKey = this.getQueueKey(time, timeAdd);
        return this.queueRoomsWithRatingsMap[queueKey].shift();
    }

    removeRoomWithRatingsFromQueue(time: number, timeAdd: number) {
        // TODO: Переделать на настоящее удаление комнаты из очереди
        // Пока что это тоже самое что и получение комнаты из очереди
        this.takeFirstRoomWithRatings(time, timeAdd);
    }

    clearRooms() {
        this.queueRoomsMap = {};
        this.queueRoomsWithRatingsMap = {};
    }

    getQueueKey(time: number, timeAdd: number) {
        return time + ',' + timeAdd;
    }
}
