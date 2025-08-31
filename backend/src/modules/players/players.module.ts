import { Module } from '@nestjs/common';
import { PlayersController } from './players.controller';
import { PlayersService } from './players.service';
import {
    FriendsMainpulation,
    FriendsMainpulationSchema,
    Player,
    PlayerAuth,
    PlayerAuthSchema,
    PlayerSchema,
    Rating,
    RatingSchema,
} from './schemas';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtService } from '@nestjs/jwt';
import { PlayersNotifyService } from './PlayersNotify.service';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Player.name, schema: PlayerSchema },
            { name: PlayerAuth.name, schema: PlayerAuthSchema },
            { name: Rating.name, schema: RatingSchema },
            {
                name: FriendsMainpulation.name,
                schema: FriendsMainpulationSchema,
            },
        ]),
    ],
    controllers: [PlayersController],
    providers: [PlayersService, JwtService, PlayersNotifyService],
    exports: [PlayersService, PlayersNotifyService],
})
export class PlayersModule {}
