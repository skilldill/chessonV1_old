import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';
import { InvitesModule, PlayersModule, RoomsModule } from './modules';
import { QueueModule } from './modules/queue';
import { TimerModule } from './modules/timer';
import { AuthModule } from './modules/auth';
import { GamesModule } from './modules/games';
import { MailerModule } from '@nestjs-modules/mailer';
import { ChessonMailerModule } from './modules/mailer';
import { ChatsModule } from './modules/chats';
import { AdminModule } from './modules/admin/admin.module';
import { FeedbackModule } from './modules/feedback';

@Module({
    imports: [
        ConfigModule.forRoot({
            envFilePath:
                process.env.NODE_ENV === 'dev'
                    ? './enviroments/.env'
                    : './enviroments/prod.env',
        }),
        MongooseModule.forRoot(
            `mongodb://root:chessondb@${process.env.DB_HOST}:27017`,
            {
                dbName: 'chesson',
            },
        ),
        MailerModule.forRoot({
            transport: {
                host: process.env.SMTP_HOST,
                port: 465,
                secure: true,
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
                },
            },
            defaults: {
                from: '"nest-modules" <modules@nestjs.com>',
            },
        }),
        ScheduleModule.forRoot(),
        RoomsModule,
        QueueModule,
        TimerModule,
        PlayersModule,
        AuthModule,
        GamesModule,
        InvitesModule,
        ChatsModule,
        ChessonMailerModule,
        FeedbackModule,
        AdminModule,
    ],
})
export class AppModule {}
