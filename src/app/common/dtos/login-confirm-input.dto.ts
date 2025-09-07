import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class LoginConfirmInputDto {
    @IsEmail({}, { message: 'Email incorrect.' })
    email: string;

    @IsString()
    @IsNotEmpty({ message: 'Entrez le code OTP reçu par email.' })
    token: string;
}