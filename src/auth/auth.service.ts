import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User, UserRole } from '../users/entities/user.entity.js';
import { Repository } from 'typeorm';
import { Profile } from '../profiles/entities/profile.entity.js';
import { CreateUserDto } from './dto/user-register.dto.js';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto.js';
import { CreateSpecialUserDto } from './dto/admin-register.dto.js';


@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(Profile)
    private readonly profileRepo: Repository<Profile>,

    private readonly jwtService: JwtService,

  ) { }

  async register(userData: CreateUserDto) {
    // Checking user with this email is exist
    const existingUser = await this.userRepo.findOne({
      where: { email: userData.email},
    })
    if (existingUser) {
      throw new ConflictException("User with this email is already exist.");
    }
    // Hash password
    const hashPassword = await bcrypt.hash(userData.password, 10);

    // Create new user
    const user = this.userRepo.create({
      email: userData.email,
      password: hashPassword,
      role:UserRole.CUSTOMER
    })

    const savedUser = await this.userRepo.save(user);
    // Create profile
    const profile = this.profileRepo.create({
      firstName: userData.firstName,
      lastName: userData.lastName,
      phone: userData.phone,
      address: userData.address,
      user:savedUser
    })
    await this.profileRepo.save(profile);
    return this.generateToken(user)
  }

  async registerStaff(userData:CreateSpecialUserDto) {
    // Checking user with this email is exist
    const existingUser = await this.userRepo.findOne({
      where: { email: userData.email},
    })
    if (existingUser) {
      throw new ConflictException("User with this email is already exist.");
    }
    // Hash password
    const hashPassword = await bcrypt.hash(userData.password, 10);

    // Create new user
    const user = this.userRepo.create({
      email: userData.email,
      password: hashPassword,
      role:userData.role as UserRole
    })

    const savedUser = await this.userRepo.save(user);
    // Create profile
    const profile = this.profileRepo.create({
      firstName: userData.firstName,
      lastName: userData.lastName,
      phone: userData.phone,
      address: userData.address,
      user:savedUser
    })
    await this.profileRepo.save(profile);
    return "User Created Sucessfully!"
  }

  async login(loginData: LoginDto) {
    const user = await this.userRepo.findOne({
      where: { email: loginData.email },
      relations:{profile:true}
    })
    if (!user) {
      throw new UnauthorizedException("Invalid Credentials!");
    }

    const isPasswordValid = bcrypt.compare(loginData.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException("Invalid Credentials!");
    }
    return this.generateToken(user)
  }

  private generateToken(user: any) {
    const payload = {
      sub: user.id,
      email: user.email,
      role:user.role
    }
    return {
      access_token: this.jwtService.sign(payload),
      user: {
              id: user.id,
              email: user.email,
              role: user.role,
          }
    }
  }
}
