import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ComplaintDocument = HydratedDocument<Complaint>;

@Schema()
export class Complaint {
    @Prop()
    fromNickname: string;

    @Prop({ required: true })
    toNickname: string;

    @Prop({ required: true })
    date: string;

    @Prop({ required: true })
    reason: string;

    @Prop()
    readed: boolean;
}

export const ComplaintSchema = SchemaFactory.createForClass(Complaint);
