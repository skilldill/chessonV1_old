import { Prop, Schema, SchemaFactory, raw } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type GroupsManipulationDocument = HydratedDocument<GroupsManipulation>;

@Schema()
export class GroupsManipulation {
    @Prop({ unique: true, required: true })
    nickname: string;

    @Prop([
        raw({
            nickname: { type: String },
            date: { type: String },
        }),
    ])
    approveList: Array<Record<string, any>>;

    @Prop([
        raw({
            nickname: { type: String },
            date: { type: String },
        }),
    ])
    waitList: Array<Record<string, any>>;
}

export const GroupsManipulationSchema =
    SchemaFactory.createForClass(GroupsManipulation);
