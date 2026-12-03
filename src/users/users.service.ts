import { Injectable, NotFoundException } from '@nestjs/common';

//import { UpdateUserDto } from './dto/update-user.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { User, UserRole } from './entities/user.entity.js';
import { Repository } from 'typeorm';
import { Profile } from '../profiles/entities/profile.entity.js';
import { NotFoundError } from 'rxjs';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,

    @InjectRepository(Profile)
    private readonly profileRepo: Repository<Profile>
  ) { }

//   async create( ) {
//
//   }

  findAll() {
    return `This action returns all users`;
  }

  async findOneById(id: string) {
    const user = this.userRepo.findOne({
      where: { id, isDeleted: false },
      relations:{profile:true}
    })
    if (!user) throw new NotFoundException("User not found!");
    return user;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  // update(id: number, updateUserDto: UpdateUserDto) {
  //   return `This action updates a #${id} user`;
  // }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
