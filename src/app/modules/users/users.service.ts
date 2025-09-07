import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {

    constructor(private prisma: PrismaService) {}

    async findById(id: number) {
        return await this.prisma.user.findFirst({
            where: { id }
        });
    }


    async findByEmail(email: string) {
        return await this.prisma.user.findFirst({
            where: { email }
        });
    }

    
    async findByEmailAndOtp(email: string, token: string) {
        return await this.prisma.user.findFirst({
            where: {
                email,
                otpCodes: {
                    some: { token }
                }
            }
        })
    }


    async deleteOtp(token: string) {
        const otp = await this.prisma.otpCode.findFirst({
            where: { token }
        })
        await this.prisma.otpCode.delete({
            where: { id: otp.id }
        });
    }
}
