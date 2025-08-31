import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type GameDocument = HydratedDocument<Game>;

@Schema()
export class Game {
    @Prop([String])
    players: string[];

    @Prop([String])
    colors: string[]; // Задаются по тому же порядку по какому и игроки

    @Prop([String])
    ratings: string[]; // Задаются по тому же порядку по какому и игроки

    @Prop(Boolean)
    isPublic: boolean;

    @Prop(String)
    date: string;

    @Prop(
        raw({
            timeWhite: { type: Number },
            timeBlack: { type: Number },
            timeAdd: { type: Number },
        }),
    )
    timeConfig: Record<string, any>;

    @Prop([
        raw({
            from: { type: [Number] },
            to: { type: [Number] },
            figureType: { type: String },
            figureColor: { type: String },
            timeWhite: { type: Number },
            timeBlack: { type: Number },
            FEN: { type: String },
        }),
    ])
    moves: Array<Record<string, any>>;

    @Prop(String)
    result: string;

    @Prop(String)
    winner: string;

    @Prop(
        raw({
            timeWhite: { type: Number },
            timeBlack: { type: Number },
        }),
    )
    endTimes: Record<string, any>;
}

export const GameSchema = SchemaFactory.createForClass(Game);
