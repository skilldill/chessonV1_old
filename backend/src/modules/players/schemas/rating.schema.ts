import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type RatingDocument = HydratedDocument<Rating>;

@Schema()
export class Rating {
    @Prop({ unique: true, required: true })
    email: string;

    @Prop([
        raw({
            value: { type: Number },
            date: { type: String },
            ratingType: { type: String },
        }),
    ])
    bullet: Array<Record<string, any>>;

    @Prop([
        raw({
            value: { type: Number },
            date: { type: String },
            ratingType: { type: String },
        }),
    ])
    blitz: Array<Record<string, any>>;

    @Prop([
        raw({
            value: { type: Number },
            date: { type: String },
            ratingType: { type: String },
        }),
    ])
    rapid: Array<Record<string, any>>;

    @Prop([
        raw({
            value: { type: Number },
            date: { type: String },
            ratingType: { type: String },
        }),
    ])
    classic: Array<Record<string, any>>;
}

export const RatingSchema = SchemaFactory.createForClass(Rating);
