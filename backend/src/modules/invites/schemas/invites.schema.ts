import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type InvitesDocument = HydratedDocument<Invites>;

@Schema()
export class Invites {
    @Prop(String)
    email: string;

    @Prop(Boolean)
    used: boolean;
}

export const InvitesSchema = SchemaFactory.createForClass(Invites);
