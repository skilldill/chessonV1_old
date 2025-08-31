import {
    BadRequestException,
    Body,
    Controller,
    Get,
    Param,
    Post,
    Req,
    Res,
    Sse,
} from '@nestjs/common';
import { QueueService } from '../queue';
import { RoomsService } from './rooms.service';
import { TimeConfig } from './rooms.types';
import { getGameDto, getRoomDto } from './rooms.utils';
import { Public } from 'src/decorators/public.decorator';

@Controller({
    path: '/api_v1/rooms',
})
export class RoomsController {
    constructor(
        private roomService: RoomsService,
        private queueSevice: QueueService,
    ) {}

    @Get()
    getRooms() {
        return [];
    }

    @Public()
    @Get('/:id')
    getRoom(@Param('id') id: string) {
        const room = this.roomService.getRoom(id);

        if (!room) throw new BadRequestException('Комната не найдена');

        return getRoomDto(room);
    }

    @Public()
    @Post('/create')
    createRoom(@Body() body: TimeConfig) {
        const room = this.roomService.createRoom(body);
        return getRoomDto(room);
    }

    @Public()
    @Post('/reg_in_room/:id')
    async regInRoom(
        @Param('id') id: string,
        @Res({ passthrough: true }) response: any,
        @Req() request: any,
        @Body() body: any,
    ) {
        const room = this.roomService.getRoom(id);

        if (!!room) {
            if (room.playersCount < 2 && !body.isWatch) {
                const player = await this.roomService.regInRoom(
                    id,
                    request.headers,
                );
                response.cookie('playerId', player.id);

                return getGameDto(room, player);
            }

            // TODO: обработка наблюдателя
            // Возвращаем текущее состояние игры чтобы наблюдатель
            // мог следить за игрой
            // текущее состояние должно храниться в room
            response.cookie('playerId', 'null');
            return getRoomDto(room);
        }

        throw new BadRequestException('Комната не найдена');
    }

    @Public()
    @Post('/move/:id')
    newMove(@Param('id') id: string, @Req() request: any, @Body() move: any) {
        const room = this.roomService.getRoom(id);
        this.roomService.newMove(room, request.cookies.playerId, move);
    }

    @Public()
    @Post('/offer_draw/:id')
    offerDraw(@Param('id') id: string, @Req() request: any) {
        const room = this.roomService.getRoom(id);
        this.roomService.offerDraw(room, request.cookies.playerId);
    }

    @Public()
    @Post('/accept_draw/:id')
    acceptDraw(@Param('id') id: string, @Req() request: any) {
        const room = this.roomService.getRoom(id);
        this.roomService.acceptOfferDraw(room, request.cookies.playerId);
    }

    @Public()
    @Post('/surrender/:id')
    surrender(@Param('id') id: string, @Req() request: any) {
        const room = this.roomService.getRoom(id);
        this.roomService.surrender(room, request.cookies.playerId);
    }

    @Public()
    @Post('/offer_rematch/:id')
    offerRematch(@Param('id') id: string, @Req() request: any) {
        const room = this.roomService.getRoom(id);
        this.roomService.offerRematch(room, request.cookies.playerId);
    }

    @Public()
    @Post('/accept_rematch/:id')
    acceptRematch(@Param('id') id: string, @Req() request: any) {
        const room = this.roomService.getRoom(id);

        // Проверяем что игрок, который принимает рематч
        // находится в комнате
        if (!!room.getPlayerById(request.cookies.playerId)) {
            room.prepareForRematch();
        }
    }

    @Public()
    @Post('/random')
    randomRoom(@Body() body: TimeConfig) {
        if (this.queueSevice.getQueueLength(body.time, body.timeAdd) > 0) {
            const roomFromQueue = this.queueSevice.takeFirstRoom(
                body.time,
                body.timeAdd,
            );
            return getRoomDto(roomFromQueue);
        }

        const room = this.roomService.createRoom(body);
        this.queueSevice.addRoomInQueue(room);

        return getRoomDto(room);
    }

    @Public()
    @Post('/cancel_random')
    cancelRandomRoom(@Body() body: TimeConfig, @Req() request: any) {
        // Проверяем что у пользователя есть кука
        if (!!request.cookies.playerId && request.cookies.playerId !== 'null') {
            const room = this.queueSevice.getFirstRoom(body.time, body.timeAdd);

            // Если пользователь создатель комнаты, то удаляем комнату из очереди
            if (!!room.getPlayerById(request.cookies.playerId)) {
                this.queueSevice.removeRoomFromQueue(body.time, body.timeAdd);
            }
        }
    }

    @Post('/random_with_ratings')
    randomRoomWithRatings(@Body() body: TimeConfig, @Req() request: any) {
        if (
            this.queueSevice.getQueueWithRatingsLength(
                body.time,
                body.timeAdd,
            ) > 0
        ) {
            const roomFromQueue = this.queueSevice.takeFirstRoomWithRatings(
                body.time,
                body.timeAdd,
            );
            return getRoomDto(roomFromQueue);
        }

        const room = this.roomService.createRoom(body, true);
        this.queueSevice.addRoomInQueueWithRatings(room);

        return getRoomDto(room);
    }

    @Public()
    @Post('/cancel_random_with_ratings')
    cancelRandomRoomWithRatings(@Body() body: TimeConfig, @Req() request: any) {
        // Проверяем что у пользователя есть кука
        if (!!request.cookies.playerId && request.cookies.playerId !== 'null') {
            const room = this.queueSevice.getFirstRoomWithRatings(
                body.time,
                body.timeAdd,
            );

            // Если пользователь создатель комнаты, то удаляем комнату из очереди
            if (!!room.getPlayerById(request.cookies.playerId)) {
                this.queueSevice.removeRoomWithRatingsFromQueue(
                    body.time,
                    body.timeAdd,
                );
            }
        }
    }

    @Public()
    @Post('/send_message/:id')
    sendChatMessage(
        @Param('id') id: string,
        @Body() body: { message: string },
        @Req() request: any,
    ) {
        const room = this.roomService.getRoom(id);
        if (
            !!request.cookies.playerId &&
            request.cookies.playerId !== 'null' &&
            room.checkPlayerInRoom(request.cookies.playerId)
        ) {
            room.sendMessage(request.cookies.playerId, body.message);
        }
    }

    @Public()
    @Sse('/sse/:id')
    sse(@Param('id') id: string, @Req() request: any) {
        const room = this.roomService.getRoom(id);

        // Если есть куки, значит игрок вошел в комнату
        if (!!request.cookies.playerId && request.cookies.playerId !== 'null') {
            const player = room.getPlayerById(request.cookies.playerId);

            return player.subscribeToMessages();
        }

        return room.subscribeToWatch();
    }

    // Admin Mode
    @Post('/clear_queue')
    clearQueue() {
        this.queueSevice.clearRooms();
    }
}
