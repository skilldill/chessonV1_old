import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AuthDocument = HydratedDocument<Auth>;

@Schema()
export class Auth {
    @Prop({ unique: true, required: true })
    email: string;

    @Prop([String])
    tokens: string[];
}

export const AuthSchema = SchemaFactory.createForClass(Auth);
