import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
	const app = await NestFactory.create(AppModule, {
		cors: true
	});

	app.useGlobalPipes(
		new ValidationPipe({
			whitelist: true, // supprime les champs non définis dans le DTO
			forbidNonWhitelisted: true, // lève une erreur si des champs non attendus sont présents
			transform: true, // transforme les payloads en instances de classes
		}),
	);

	await app.listen(process.env.PORT || 3000);
}
bootstrap();
