import { Injectable, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { MailService } from '../mail/mail.service';
import { JwtPayload } from 'src/app/common/interfaces/jwt-payload.interface';
import { UserLoginInputDto } from 'src/app/common/dtos/user-login-input.dto';
import { LoginConfirmInputDto } from 'src/app/common/dtos/login-confirm-input.dto';
import { PrismaService } from '../prisma/prisma.service';
import { generateOTP } from 'src/app/common/helpers/generateOTP';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
        private userService: UsersService,
        private mailService: MailService
    ) { }

    
    async login(data: UserLoginInputDto) {
        const user = await this.userService.findByEmail(data.email);

        if (!user) {
            throw new NotFoundException("Utilisateur introuvable");
        }

        await this.sendLoginToken(user);
    }


    async confirmOtpToken(data: LoginConfirmInputDto) {
        const user = await this.userService.findByEmailAndOtp(data.email, data.token);

        if (!user) {
            throw new NotFoundException("Code de confirmation incorrect.");
        }

        await this.userService.deleteOtp(data.token);
        const payload: JwtPayload = { id: user.id, role: user.role as any };

        return {
            access_token: this.jwtService.sign(payload),
            id: user.id,
            role: user.role
        };
    }


    async sendLoginToken(user: any) {
        const otpcode = generateOTP();

        await this.prisma.otpCode.create({ data: { token: otpcode, userId: user.id }});
        await this.mailService.sendMail(
            user.email,
            'Sales SAAS',
            null,
            `Bienvenue sur Sales.<br/>Utilisez ce code pour vous connecter: <h3>${otpcode}</h3>`
        );
    }
}
