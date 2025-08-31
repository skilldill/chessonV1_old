import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type FeedbackDocument = HydratedDocument<Feedback>;

@Schema()
export class Feedback {
    @Prop({ required: true })
    nickname: string;

    @Prop({ required: true })
    date: string;

    @Prop({ required: true })
    content: string;

    @Prop()
    readed: boolean;
}

export const FeedbackSchema = SchemaFactory.createForClass(Feedback);
