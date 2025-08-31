import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Invites } from './schemas';

@Injectable()
export class InvitesService {
    constructor(
        @InjectModel(Invites.name)
        private readonly invitesModel: Model<Invites>,
    ) {}

    async createInvite() {
        const invite = await this.invitesModel.create({ used: false });
        return { id: invite._id, used: false, email: undefined };
    }

    async updateInvite(inviteId: string, email: string) {
        const invite = await this.invitesModel.findById(inviteId).exec();
        invite.used = true;
        invite.email = email;
        invite.save();
    }

    async checkExistInvite(inviteId: string) {
        const invite = await this.invitesModel.findById(inviteId).exec();
        return !!invite;
    }

    async getInvites() {
        const invites = await this.invitesModel.find().exec();
        return invites.map((invite) => ({
            id: invite._id,
            used: invite.used,
            email: invite.email,
        }));
    }
}
