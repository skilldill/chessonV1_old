import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { PasswordRecoveryTemplate } from './templates/passwordRecoveryTemplate';

@Injectable()
export class ChessonMailerService {
    private fromMail = process.env.SMTP_MAIL;

    constructor(private readonly mailerService: MailerService) {}

    public example(): void {
        this.mailerService
            .sendMail({
                to: this.fromMail, // list of receivers
                from: 'chessonru@yandex.ru', // sender address
                subject: 'Testing Nest MailerModule ✔', // Subject line
                text: 'welcome', // plaintext body
                html: '<b>Очень люблю кису :3</b>', // HTML body content
            })
            .then(() => {})
            .catch(() => {
                console.log('error');
            });
    }

    sendRecoverPassworMail(toEmail: string, recoveryToken: string) {
        console.log(this.fromMail);
        this.mailerService
            .sendMail({
                to: toEmail,
                from: this.fromMail,
                subject: 'Восстановление пароля в ChessOn.ru',
                text: 'Восстановление пароля',
                html: PasswordRecoveryTemplate(
                    `${process.env.FRONT}/authorization/recovery_password?recoveryToken=${recoveryToken}`,
                ),
            })
            .then(() => {})
            .catch(() => {
                console.log('error');
            });
    }
}
