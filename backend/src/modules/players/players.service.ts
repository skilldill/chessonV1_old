import {
    ConflictException,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import {
    createBaseFriendsManipulation,
    createFriendInvite,
    getPlayerDto,
    getPlayersListDto,
    getStartRating,
} from './players.utils';
import { OfferNewGameDto, RatingTypeNames } from './players.types';
import { InjectModel } from '@nestjs/mongoose';
import { FriendsMainpulation, Player, PlayerAuth, Rating } from './schemas';
import { Model } from 'mongoose';
import { CreatePlayerDto, PlayerDto } from './dto/player.dto';
import { checkHashPassword, getPasswordHash } from 'src/shared/utils';
import {
    parseAuthorizationHeader,
    validateNickname,
    validatePassword,
} from 'src/shared/utils/authorization.utils';
import { LoginDto, PlayerAuthDto } from './dto';
import { getExceptionData } from 'src/shared/utils/exception.utils';
import { JwtService } from '@nestjs/jwt';
import { jwtConstants } from '../auth/auth.consts';
import { PlayersNotifyService } from './PlayersNotify.service';
import { MessageEventNames, TimeConfig } from '../rooms/rooms.types';
import { createMessage, getMatchTypeByTime } from '../rooms/rooms.utils';

@Injectable()
export class PlayersService {
    constructor(
        @InjectModel(Player.name) private readonly playerModel: Model<Player>,
        @InjectModel(PlayerAuth.name)
        private readonly playerAuthModel: Model<PlayerAuth>,
        private jwtService: JwtService,
        @InjectModel(Rating.name) private readonly ratingModel: Model<Rating>,
        @InjectModel(FriendsMainpulation.name)
        private readonly friendsManipulationModel: Model<FriendsMainpulation>,
        private notificationService: PlayersNotifyService,
    ) {}

    /**
     * Проверяет существует ли в базе пользователь с указаным email
     * @returns Возвращает true если пользователь найден и false если не найден
     */
    async checkExistPlayerWithEmail(email: string) {
        const foundPlayerWithEmail = await this.playerModel
            .findOne({ email })
            .exec();
        return !!foundPlayerWithEmail;
    }

    /**
     * Проверяет существует ли в базе пользователь с указаным nickname
     * @returns Возвращает true если пользователь найден и false если не найден
     */
    async checkExistPlayerWithNickname(nickname: string) {
        const foundPlayerWithEmail = await this.playerModel
            .findOne({ nickname })
            .exec();
        return !!foundPlayerWithEmail;
    }

    /**
     * Проверяет на валидность данные для регистрации
     * nickname должен быть уникальным
     * email должен быть уникальным
     * пароль должен быть более менее безопасным
     * @param createPlayerDto
     * @returns ответ с описанием проблем данных для регистрации
     */
    async validateCreateData(createPlayerDto: CreatePlayerDto) {
        const { password, email, nickname } = createPlayerDto;

        const notCorrectAnswer = {
            email: '',
            nickname: '',
            password: '',
        };

        const emailExist = await this.checkExistPlayerWithEmail(email);
        const nicknameExist = await this.checkExistPlayerWithNickname(nickname);
        const validateDataPassword = validatePassword(password);
        const validateDataNickname = validateNickname(nickname);

        if (emailExist)
            notCorrectAnswer.email =
                'Пользователь с такой электронной почтой уже зарегистрирован';

        if (nicknameExist)
            notCorrectAnswer.nickname =
                'Пользователь с таким никнеймом уже зарегистрирован';

        if (!validateDataPassword.securePassword)
            notCorrectAnswer.password = validateDataPassword.cause;

        if (validateDataNickname.cause.length > 0)
            notCorrectAnswer.nickname = validateDataNickname.cause;

        return notCorrectAnswer;
    }

    async createPlayer(createPlayerDto: CreatePlayerDto): Promise<PlayerDto> {
        const checkCreateData = await this.validateCreateData(createPlayerDto);

        if (
            checkCreateData.email.length > 0 ||
            checkCreateData.nickname.length > 0 ||
            checkCreateData.password.length > 0
        )
            throw new ConflictException(getExceptionData(checkCreateData));

        const { password, nickname, email, ...createPlayer } = createPlayerDto;

        // Создание данных для авторизации
        const passwordHash = await getPasswordHash(password);
        await this.playerAuthModel.create({
            email: email.trim(),
            nickname: nickname.trim(),
            password: passwordHash,
        });

        // Создание данных пользователя
        const createdPlayer = await this.playerModel.create({
            ...createPlayer,
            email: email.trim(),
            nickname: nickname.trim(),
            created: new Date().toString(),
        });

        // Создание данных рейтинга пользователя
        const createdRating = await this.ratingModel.create({
            email: email.trim(),
            bullet: [getStartRating(RatingTypeNames.bullet)],
            blitz: [getStartRating(RatingTypeNames.blitz)],
            rapid: [getStartRating(RatingTypeNames.rapid)],
            classic: [getStartRating(RatingTypeNames.classic)],
        });

        const playerDto = getPlayerDto(createdPlayer, createdRating);

        return playerDto;
    }

    async getAuthPlayerData(
        loginDto: LoginDto,
    ): Promise<PlayerAuthDto | undefined> {
        const playerAuth = await this.playerAuthModel.findOne({
            email: loginDto.email,
        });

        if (!!playerAuth) {
            const passwordIsMatch = await checkHashPassword(
                loginDto.password,
                playerAuth.password,
            );

            if (passwordIsMatch) return playerAuth;

            return undefined;
        }

        return undefined;
    }

    async getPlayerById(playerId: string): Promise<PlayerDto> {
        const player = await this.playerModel.findById(playerId).exec();
        const rating = await this.ratingModel
            .findOne({ email: player.email })
            .exec();

        return getPlayerDto(player, rating);
    }

    async getPlayerByNickname(
        nickname: string,
        isCurrent = false,
    ): Promise<PlayerDto & { isSuperuser?: boolean }> {
        const player = await this.playerModel.findOne({ nickname }).exec();
        const rating = await this.ratingModel
            .findOne({ email: player.email })
            .exec();

        return getPlayerDto(player, rating, isCurrent);
    }

    async getPlayers() {
        const lookupStage = {
            $lookup: {
                from: 'ratings',
                localField: 'email',
                foreignField: 'email',
                as: 'rating',
            },
        };

        const players = await this.playerModel.aggregate([lookupStage]).exec();
        return getPlayersListDto(players);
    }

    async getPlayersByNicknames(nicknames: string[]) {
        const matchStage = {
            $match: {
                nickname: { $in: nicknames },
            },
        };

        const lookupStage = {
            $lookup: {
                from: 'ratings',
                localField: 'email',
                foreignField: 'email',
                as: 'rating',
            },
        };

        const friends = await this.playerModel
            .aggregate([matchStage, lookupStage])
            .exec();
        return getPlayersListDto(friends);
    }

    async getPlayerFriendsByNickname(nickname: string) {
        const player = await this.playerModel.findOne({ nickname }).exec();
        return await this.getPlayersByNicknames(player.friends);
    }

    async getPlayerApproveList(nickname: string) {
        try {
            const playerFriendsManager = await this.friendsManipulationModel
                .findOne({ nickname })
                .exec();

            if (!playerFriendsManager)
                return await Promise.resolve([]);

            const playersInApproveList = playerFriendsManager.approveList.map(
                (player) => player.nickname,
            );
            return await this.getPlayersByNicknames(playersInApproveList);
        } catch (error) {
            console.error(error);
            return await Promise.resolve([]);
        }
    }

    async getCurrentPlayer(token: string) {
        const payload = await this.jwtService.verifyAsync(token, {
            secret: jwtConstants.secret,
        });

        const current = await this.getPlayerByNickname(payload.nickname, true);

        return current;
    }

    async subscribeToNotification(nickname: string) {
        return this.notificationService.subscribeToNotifications(nickname);
    }

    async getCurrentPlayerByHeaderAuthorization(headers: any) {
        const token = parseAuthorizationHeader(headers);

        if (!token) throw new UnauthorizedException();

        return this.getCurrentPlayer(token);
    }

    async updateRatingByType(
        nickname: string,
        ratingValue: number,
        ratingType: RatingTypeNames,
    ) {
        const { email } = await this.getPlayerByNickname(nickname);
        const playerRating = await this.ratingModel.findOne({ email });
        playerRating[ratingType].push(
            getStartRating(ratingType, Math.round(ratingValue)),
        );
        playerRating.save();
    }

    /**
     * Проверяет что текущий пользователь находится в друзьях у проверяемого
     */
    async checkInFriends(playerNickname: string, targetNickname: string) {
        const targetPlayerFromDB = await this.playerModel
            .findOne({ nickname: targetNickname })
            .exec();
        return targetPlayerFromDB.friends.includes(playerNickname);
    }

    /**
     * Проверяет что текущий игрок находится в листе ожидания на друга
     */
    async checkFriendInWaitList(
        playerNickname: string,
        targetNickname: string,
    ) {
        const playerFriendsLists = await this.friendsManipulationModel
            .findOne({ nickname: playerNickname })
            .exec();
        if (!playerFriendsLists) return false;
        return !!playerFriendsLists.waitList.find(
            ({ nickname }) => nickname === targetNickname,
        );
    }

    /**
     * Возвращает список тех кто хочеть стать друзьями
     * @param nickname никнейм пользователя
     */
    async getFriendsApproveList(nickname: string) {
        const playerFriendsLists = await this.friendsManipulationModel
            .findOne({ nickname })
            .exec();
        return !!playerFriendsLists ? playerFriendsLists.approveList : [];
    }

    async inviteToFriends(playerNickname: string, invitedNickname: string) {
        // Сначала проверить что добавляемый в друзья игрок не ожидает нашего подтверждения
        // если ожидает то сразу добавляем его в друзья и очищаем листы подтвержения/ожидания

        try {
            // Получаем листы ожидания/подтверждения
            let playerFriendsManager = await this.friendsManipulationModel
                .findOne({ nickname: playerNickname })
                .exec();

            let invitedPlayerFriendsManager =
                await this.friendsManipulationModel
                    .findOne({ nickname: invitedNickname })
                    .exec();

            // Если для игрока еще не было создано управление друзьями, то создаем
            if (!playerFriendsManager)
                playerFriendsManager =
                    await this.friendsManipulationModel.create(
                        createBaseFriendsManipulation(
                            playerNickname,
                            '',
                            invitedNickname,
                        ),
                    );

            // Если для игрока еще не было создано управление друзьями, то создаем
            if (!invitedPlayerFriendsManager)
                invitedPlayerFriendsManager =
                    await this.friendsManipulationModel.create(
                        createBaseFriendsManipulation(
                            invitedNickname,
                            playerNickname,
                            '',
                        ),
                    );

            if (!!playerFriendsManager && !!invitedPlayerFriendsManager) {
                // Проверка на наличие друга в листе подтверждения
                const invitedInApproves = playerFriendsManager.approveList.find(
                    ({ nickname }) => nickname === invitedNickname,
                );

                // Если приглашенный игрок был в листе ожидания подтверждения, то
                // добавляем друзей игрокам и очищаем листы ожидания/подтверждения
                if (!!invitedInApproves) {
                    const fullPlayerDto = await this.playerModel
                        .findOne({ nickname: playerNickname })
                        .exec();
                    const fullInvitedPlayerDto = await this.playerModel
                        .findOne({ nickname: invitedNickname })
                        .exec();

                    fullPlayerDto.friends.push(invitedNickname);
                    fullPlayerDto.save();
                    playerFriendsManager.approveList =
                        playerFriendsManager.approveList.filter(
                            ({ nickname }) => nickname !== invitedNickname,
                        );
                    playerFriendsManager.save();

                    fullInvitedPlayerDto.friends.push(playerNickname);
                    fullInvitedPlayerDto.save();
                    invitedPlayerFriendsManager.waitList =
                        invitedPlayerFriendsManager.waitList.filter(
                            ({ nickname }) => nickname !== playerNickname,
                        );
                    invitedPlayerFriendsManager.save();
                    return { inFriends: true };
                } else {
                    playerFriendsManager.waitList.push(
                        createFriendInvite(invitedNickname),
                    );
                    playerFriendsManager.save();

                    invitedPlayerFriendsManager.approveList.push(
                        createFriendInvite(playerNickname),
                    );
                    invitedPlayerFriendsManager.save();

                    // Оповещаем о том что добавляемся в друзья
                    const inviteToFriendsMessage = createMessage(
                        MessageEventNames.inviteToFriends,
                        createFriendInvite(playerNickname),
                    );
                    this.notificationService.sendMessage(
                        invitedNickname,
                        inviteToFriendsMessage,
                    );

                    return { inFriends: false };
                }
            }
        } catch (error) {
            console.error(error);
        }
    }

    /**
     * Отмена заявки в друзья
     * @param playerNickname никнейм игрока который совершает отмену
     * @param invitedNickname никнейм игрока, у которого забираем заявку в друзья
     */
    async removeInviteToFriend(
        playerNickname: string,
        invitedNickname: string,
    ) {
        try {
            // Сначала находим апрув лист игрока, которому хотим отменить заявку в друзья
            // чтобы он не успел добавить в друзья
            const invitedPlayerFriendsManager =
                await this.friendsManipulationModel
                    .findOne({ nickname: invitedNickname })
                    .exec();
            invitedPlayerFriendsManager.approveList =
                invitedPlayerFriendsManager.approveList.filter(
                    ({ nickname }) => nickname !== playerNickname,
                );
            invitedPlayerFriendsManager.save();

            // Удаляем из нашего листа приглашений в друзья
            const playerFriendsManager =
                await this.friendsManipulationModel.findOne({
                    nickname: playerNickname,
                });
            playerFriendsManager.waitList =
                playerFriendsManager.waitList.filter(
                    ({ nickname }) => nickname !== invitedNickname,
                );
            playerFriendsManager.save();
        } catch (error) {
            console.error(error);
        }
    }

    /**
     * Отмена заявки К СЕБЕ в друзья
     * @param playerNickname никнейм игрока который совершает отмену
     * @param invitedNickname никнейм игрока, чью заявку в друзья отменяем
     */
    async removeApproveToFriend(
        playerNickname: string,
        invitedNickname: string,
    ) {
        try {
            // Сначала находим wait лист игрока, чью заявку в друзья хотим отменить
            const invitedPlayerFriendsManager =
                await this.friendsManipulationModel
                    .findOne({ nickname: invitedNickname })
                    .exec();
            invitedPlayerFriendsManager.waitList =
                invitedPlayerFriendsManager.waitList.filter(
                    ({ nickname }) => nickname !== playerNickname,
                );
            invitedPlayerFriendsManager.save();

            // Удаляем из нашего листа подтверждений приглашение в друзья
            const playerFriendsManager =
                await this.friendsManipulationModel.findOne({
                    nickname: playerNickname,
                });
            playerFriendsManager.approveList =
                playerFriendsManager.approveList.filter(
                    ({ nickname }) => nickname !== invitedNickname,
                );
            playerFriendsManager.save();
        } catch (error) {
            console.error(error);
        }
    }

    /**
     * Удаление из друзей
     * @param playerNickname никнейм игрока который удаляет друга
     * @param invitedNickname никнейм игрока, которого удаляют
     */
    async removeFriend(playerNickname: string, friendNickname: string) {
        try {
            const player = await this.playerModel
                .findOne({ nickname: playerNickname })
                .exec();
            player.friends = player.friends.filter(
                (name) => name !== friendNickname,
            );
            player.save();

            const exFriend = await this.playerModel
                .findOne({ nickname: friendNickname })
                .exec();
            exFriend.friends = exFriend.friends.filter(
                (name) => name !== playerNickname,
            );
            exFriend.save();
        } catch (error) {
            console.error(error);
        }
    }

    /**
     * Обновляет пароль пользователя
     * @param email эл.почта
     * @param newPassword новый пасспорт
     */
    async updatePassword(email: string, newPassword: string) {
        const playerAuth = await this.playerAuthModel.findOne({ email }).exec();

        const validateDataPassword = validatePassword(newPassword);

        if (!validateDataPassword.securePassword)
            throw new ConflictException(getExceptionData(validateDataPassword));

        const passwordHash = await getPasswordHash(newPassword);
        playerAuth.password = passwordHash;
        playerAuth.save();
    }

    async updateCurrent(headers: any, data: any) {
        try {
            const token = parseAuthorizationHeader(headers);

            if (!token) throw new UnauthorizedException();

            const current = await this.getCurrentPlayer(token);

            await this.playerModel.findByIdAndUpdate(current.id, data).exec();
        } catch (error) {
            console.error(error);
        }
    }

    async sendInviteToMatch(headers: any, data: OfferNewGameDto) {
        const { nickname, time, timeAdd, roomId } = data;

        try {
            const token = parseAuthorizationHeader(headers);
            let senderNickname = 'Аноним';
            let rating = '1000?';
            let country = '';

            if (!!token) {
                const sender = await this.getCurrentPlayer(token);
                senderNickname = sender.nickname;

                const matchType = getMatchTypeByTime(time);
                rating =
                    sender.rating[matchType][
                        sender.rating[matchType].length - 1
                    ].value;

                country = sender.country || '';
            }

            const offerMessage = createMessage<OfferNewGameDto>(
                MessageEventNames.newOfferGame,
                {
                    time,
                    timeAdd,
                    roomId,
                    nickname: senderNickname,
                    rating,
                    country,
                },
            );
            this.notificationService.sendMessage(nickname, offerMessage);
        } catch (error) {
            console.error(error);
        }
    }

    async checkIsSuperuser() {}
}
