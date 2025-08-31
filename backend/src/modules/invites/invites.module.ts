import { Module } from '@nestjs/common';
import { InvitesController } from './invites.controller';
import { InvitesService } from './invites.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Invites, InvitesSchema } from './schemas';
import { PlayersModule } from '../players';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Invites.name, schema: InvitesSchema },
        ]),
        PlayersModule,
    ],
    providers: [InvitesService],
    exports: [InvitesService],
    controllers: [InvitesController],
})
export class InvitesModule {}
