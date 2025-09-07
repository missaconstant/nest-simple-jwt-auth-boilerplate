import { Body, Controller, Post } from '@nestjs/common';
import { UserLoginInputDto } from 'src/app/common/dtos/user-login-input.dto';
import { AuthService } from './auth.service';
import { LoginConfirmInputDto } from 'src/app/common/dtos/login-confirm-input.dto';

@Controller('auth')
export class AuthController {

    constructor(
        private readonly service: AuthService
    ) {}


    @Post('login')
    login(@Body() body: UserLoginInputDto) {
        return this.service.login(body);
    }


    @Post('confirm-login')
    confirmLogin(@Body() body: LoginConfirmInputDto) {
        return this.service.confirmOtpToken(body);
    }
}
