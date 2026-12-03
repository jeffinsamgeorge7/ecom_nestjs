import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity.js';
import { Profile } from '../profiles/entities/profile.entity.js';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from '../common/strategies/jwt.strategy.js';


@Module({
  imports:[
   TypeOrmModule.forFeature([User,Profile]),
   PassportModule,
   JwtModule.registerAsync({
     imports: [ConfigModule],
     useFactory: (config: ConfigService) => ({
             secret: config.get('JWT_SECRET'),
             signOptions: {
               expiresIn: config.get('JWT_EXPIRES_IN') || '7d',
             },
           }),
           inject: [ConfigService],
   }),

 ],
  controllers: [AuthController],
  providers: [AuthService,JwtStrategy],
  exports:[AuthService,JwtModule,JwtStrategy,PassportModule]

})
export class AuthModule {}
