import { UnauthorizedException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { connected } from "src/app/common/constants/getConnectedInfos";

export class JwtGuard extends AuthGuard('jwt') {
	handleRequest(err: any, user: any, info: any, context: any) {
		if (err || !user) {
			throw new UnauthorizedException('Vous n\'êtes plus autorisé(e) à continuer.');
		}

		connected.user = user;
		return user;
	}
}