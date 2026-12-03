import { Body, Controller, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { CreateUserDto } from './dto/user-register.dto.js';
import { Public } from '../common/decorators/public.decorators.js';
import { InjectRepository } from '@nestjs/typeorm';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { CreateSpecialUserDto } from './dto/admin-register.dto.js';
import { Roles } from '../common/decorators/roles.decorators.js';
import { UserRole } from '../users/entities/user.entity.js';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService:AuthService){}

  @Post('signup')
  @Public()
  register(@Body() userData: CreateUserDto) {
    return this.authService.register(userData);
  }

  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @Post('create-user')
  userRegister(@Body() userData: CreateSpecialUserDto) {
    return this.authService.registerStaff(userData);
  }

  @Post('signin')
  @Public()
  login(@Body() loginData:LoginDto) {
    return this.authService.login(loginData)
  }
}
