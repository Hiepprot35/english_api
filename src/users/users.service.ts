import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { QueryBuilderHelper } from 'src/common/query-builder.helper';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // Lấy tất cả người dùng
  async findAll(page = 1, limit = 10): Promise<User[]> {
    return new QueryBuilderHelper(this.usersRepository, 'u')
      .where('u.isActive = :isActive', { isActive: true })
      .orderBy('createdAt', 'DESC')
      .paginate(page, limit)
      .getMany();
  }

  // Tạo người dùng mới
  async create(createUserDto: CreateUserDto): Promise<User> {
    try {
      // Bạn có thể thêm xác thực dữ liệu ở đây
      const user = this.usersRepository.create(createUserDto);
      return await this.usersRepository.save(user);
    } catch (error) {
      // Xử lý lỗi trong trường hợp tạo người dùng thất bại
      throw new Error('Error creating user: ' + error.message);
    }
  }

  // Tìm người dùng theo id
  async findOne(id: string): Promise<User | null> {
    try {
      const user = await this.usersRepository.findOneBy({ id });
      if (!user) {
        throw new Error(`User with id ${id} not found`);
      }
      return user;
    } catch (error) {
      throw new Error('Error fetching user: ' + error.message);
    }
  }

  // Xóa người dùng
  async remove(id: string): Promise<void> {
    try {
      const result = await this.usersRepository.delete(id);
      if (result.affected === 0) {
        throw new Error(`User with id ${id} not found`);
      }
    } catch (error) {
      throw new Error('Error deleting user: ' + error.message);
    }
  }

  async update(id: string, updateData: Partial<User>): Promise<User> {
    try {
      const user = await this.usersRepository.findOneBy({ id });
      if (!user) {
        throw new Error(`User with id ${id} not found`);
      }

      Object.assign(user, updateData); // merge data mới vào user
      await this.usersRepository.save(user);

      return user;
    } catch (error) {
      throw new Error('Error updating user: ' + error.message);
    }
  }
}
