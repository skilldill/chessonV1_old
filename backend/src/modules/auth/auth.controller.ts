import {
    Body,
    Controller,
    HttpCode,
    HttpStatus,
    Request,
    Post,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from '../../decorators/public.decorator';
import {
    CreatePlayerDto,
    LoginDto,
    RecoveryPasswordDto,
    StartRecoveryPasswordDto,
} from '../players/dto';

@Controller('/api_v1/auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Public()
    @HttpCode(HttpStatus.OK)
    @Post('/login')
    async signIn(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }

    @Public()
    @HttpCode(HttpStatus.OK)
    @Post('/registration')
    async registration(
        @Body() createPlayerDto: CreatePlayerDto,
    ) {
        return this.authService.registration(createPlayerDto);
    }

    @Public()
    @HttpCode(HttpStatus.OK)
    @Post('/start_recovery_password')
    async startRecoveryPassword(
        @Body() startRecoveryPasswordDto: StartRecoveryPasswordDto,
    ) {
        return await this.authService.createTokenForPasswordRecovery(
            startRecoveryPasswordDto.email,
        );
    }

    @Public()
    @HttpCode(HttpStatus.OK)
    @Post('/check_exist_recovery_password_token')
    async checkExistRecoveryPasswordToken(
        @Body() recoveryPasswordDto: Omit<RecoveryPasswordDto, 'password'>,
    ) {
        return this.authService.checkExistRecoveryPasswordToken(
            recoveryPasswordDto.token,
        );
    }

    @Public()
    @HttpCode(HttpStatus.OK)
    @Post('/recovery_password')
    async recoveryPassword(@Body() recoveryPasswordDto: RecoveryPasswordDto) {
        await this.authService.recoveryPassword(
            recoveryPasswordDto.token,
            recoveryPasswordDto.password,
        );
    }

    @Post('/logout')
    @HttpCode(HttpStatus.OK)
    async logout(@Request() request: any) {
        await this.authService.logout(request.headers);
    }
}
