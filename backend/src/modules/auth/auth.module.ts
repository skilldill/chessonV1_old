import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { jwtConstants } from './auth.consts';
import { PlayersModule } from '../players';
import { HttpModule } from '@nestjs/axios';
import { MongooseModule } from '@nestjs/mongoose';
import { Auth, AuthSchema } from './schemas';
import { ChessonMailerModule } from '../mailer';
import { InvitesModule } from '../invites';

@Module({
    imports: [
        HttpModule,
        PlayersModule,
        MongooseModule.forFeature([{ name: Auth.name, schema: AuthSchema }]),
        JwtModule.register({
            global: true,
            secret: jwtConstants.secret,
            signOptions: {},
        }),
        ChessonMailerModule,
        InvitesModule,
    ],
    providers: [
        AuthService,
        {
            provide: APP_GUARD,
            useClass: AuthGuard,
        },
    ],
    controllers: [AuthController],
    exports: [AuthService],
})
export class AuthModule {}
