import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './dto/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UserService {
  constructor(@InjectRepository(User) readonly userRepo: Repository<User>) {}

  async createUser(data: Partial<User>): Promise<User> {
    const user = this.userRepo.create(data);
    return await this.userRepo.save(user);
  }

  async findAll(): Promise<User[]> {
    return await this.userRepo.find();
  }
  async updateUser(id: number, data: Partial<User>): Promise<User> {
    await this.userRepo.update(id, data);
    const updatedUser = await this.userRepo.findOneBy({ id });
    if (!updatedUser) {
      throw new Error('User not found after update');
    }
    return updatedUser;
  }

  async deleteUser(id: string): Promise<void> {
    await this.userRepo.delete(id);
  }
}
