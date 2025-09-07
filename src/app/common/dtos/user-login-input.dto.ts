import { IsEmail } from "class-validator";

export class UserLoginInputDto {
    @IsEmail({}, { message: 'Email incorrect.' })
    email: string;
}