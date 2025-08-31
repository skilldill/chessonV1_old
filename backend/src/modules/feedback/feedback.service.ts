import { Injectable } from '@nestjs/common';
import { ComplaintCreateDto, FeedbackCreateDto } from './feedback.types';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Feedback } from './schemas/feedback.schema';
import { Complaint } from './schemas/complaint.schema';

@Injectable()
export class FeedbackService {
    constructor(
        @InjectModel(Feedback.name)
        private readonly feedbackModel: Model<Feedback>,
        @InjectModel(Complaint.name)
        private readonly complaintModel: Model<Complaint>,
    ) {}

    async createFeedback(data: FeedbackCreateDto) {
        try {
            await this.feedbackModel.create({
                ...data,
                date: new Date().toDateString(),
                readed: false,
            });
        } catch (error) {
            console.error(error);
        }
    }

    async createComplaint(data: ComplaintCreateDto) {
        try {
            await this.complaintModel.create({
                ...data,
                date: new Date().toDateString(),
                readed: false,
            });
        } catch (error) {
            console.error(error);
        }
    }

    async getFeedbacks() {
        try {
            const feedbacks = await this.feedbackModel.find().exec();
            return feedbacks.map((feedback) => ({
                id: feedback.id,
                fromNickname: feedback.nickname,
                content: feedback.content,
                date: feedback.date,
                readed: feedback.readed,
            }));
        } catch (error) {
            console.error(error);
        }
    }

    async getComplaints() {
        try {
            const complaints = await this.complaintModel.find().exec();
            return complaints.map((complaint) => ({
                id: complaint.id,
                fromNickname: complaint.fromNickname,
                toNickname: complaint.toNickname,
                reason: complaint.reason,
                readed: complaint.readed,
                date: complaint.date,
            }));
        } catch (error) {
            console.error(error);
        }
    }
}
