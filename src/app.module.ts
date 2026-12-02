import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TurmasModule } from './turmas/turmas.module';
import { PrismaModule } from './prisma/prisma.module';
import { ResponsaveisModule } from './responsaveis/responsaveis.module';
import { AlunosModule } from './alunos/alunos.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { UploadModule } from './upload/upload.module';

@Module({
  imports: [PrismaModule, TurmasModule, ResponsaveisModule, AlunosModule, AuthModule, UsersModule, UploadModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
