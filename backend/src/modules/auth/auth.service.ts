import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PlayersService } from '../players/players.service';
import { getExceptionData } from 'src/shared/utils';
import { CreatePlayerDto, LoginDto } from '../players/dto';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Auth } from './schemas';
import { jwtConstants } from './auth.consts';
import { uuid } from 'short-uuid';
import { getDatesDiffInDays } from 'src/shared/utils/date.utils';
import { ChessonMailerService } from '../mailer';
import { InvitesService } from '../invites';

@Injectable()
export class AuthService {
    private passwordsRecoveryMap: Map<string, { email: string; date: Date }> =
        new Map();

    constructor(
        @InjectModel(Auth.name) private readonly authModel: Model<Auth>,
        private jwtService: JwtService,
        private playersService: PlayersService,
        private chessonMailerService: ChessonMailerService,
        private invitesService: InvitesService,
    ) {}

    async login(loginDto: LoginDto) {
        const playerAuth = await this.playersService.getAuthPlayerData(
            loginDto,
        );

        if (!playerAuth)
            throw new NotFoundException(
                getExceptionData('Неверный логин или пароль'),
            );

        const payload = {
            nickname: playerAuth.nickname,
            email: playerAuth.email,
        };

        const accessToken = await this.jwtService.signAsync(payload);

        const playerAuthTokens = await this.authModel
            .findOne({ email: loginDto.email })
            .exec();

        if (!!playerAuthTokens) {
            playerAuthTokens.tokens.push(accessToken);
            playerAuthTokens.save();
        } else {
            await this.authModel.create({
                email: loginDto.email.trim(),
                tokens: [accessToken],
            });
        }

        return {
            accessToken,
        };
    }

    async registration(
        createPlayerDto: CreatePlayerDto,
    ) {
        // const { inviteId } = createPlayerDto;
        // const isExistInvite = await this.invitesService.checkExistInvite(
        //     inviteId,
        // );

        // if (!isExistInvite) throw new ConflictException();

        await this.playersService.createPlayer(createPlayerDto);

        const payload = {
            nickname: createPlayerDto.nickname,
            email: createPlayerDto.email,
        };

        const accessToken = await this.jwtService.signAsync(payload);
        await this.authModel.create({
            email: createPlayerDto.email.trim(),
            tokens: [accessToken],
        });

        // await this.invitesService.updateInvite(inviteId, createPlayerDto.email);

        return {
            accessToken,
        };
    }

    async logout(headers: any) {
        const [type, token] = headers.authorization?.split(' ') ?? [];

        const payload = await this.jwtService.verifyAsync(token, {
            secret: jwtConstants.secret,
        });

        try {
            const playerAuthTokens = await this.authModel
                .findOne({ email: payload.email })
                .exec();
            playerAuthTokens.tokens = [];
            playerAuthTokens.save();
        } catch (error) {
            console.error(error);
        }
    }

    async createTokenForPasswordRecovery(email: string) {
        const emailExist = await this.playersService.checkExistPlayerWithEmail(
            email,
        );

        if (!emailExist)
            throw new NotFoundException(
                getExceptionData(
                    'Пользователь с таким email не зарегистрирован',
                ),
            );

        const recoveryToken: string = uuid();
        this.passwordsRecoveryMap.set(recoveryToken, {
            email,
            date: new Date(),
        });

        this.chessonMailerService.sendRecoverPassworMail(email, recoveryToken);

        // FOR testing
        // return recoveryToken;
    }

    async checkExistRecoveryPasswordToken(recoveryToken: string) {
        const recoveryData = this.passwordsRecoveryMap.get(recoveryToken);
        return !!recoveryData;
    }

    async recoveryPassword(recoveryToken: string, password: string) {
        const recoveryData = this.passwordsRecoveryMap.get(recoveryToken);

        // Провреям что пользователь запросил токен для восстановления пароля
        if (!recoveryData)
            throw new NotFoundException(
                getExceptionData('Не действительный токен'),
            );

        // проверяем что токен еще не протух, жизнь токена один день
        // TODO: сделать в часах, а не в днях
        const diffDays = getDatesDiffInDays(new Date(), recoveryData.date);

        if (diffDays > 1) {
            // Если токен протух, подчищаем данные
            this.passwordsRecoveryMap.delete(recoveryToken);
            throw new NotFoundException(
                getExceptionData('Не действительный токен'),
            );
        }

        await this.playersService.updatePassword(recoveryData.email, password);
        this.passwordsRecoveryMap.delete(recoveryToken);
    }
}
