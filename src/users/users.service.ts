import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    try {
      const createdUser = new this.userModel(createUserDto);
      return await createdUser.save();
    } catch (error) {
      if (error.code === 11000) {
        throw new HttpException('Email already exists', HttpStatus.CONFLICT);
      }
      throw new HttpException('Failed to create user', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async findAll(query?: any): Promise<User[]> {
    const filter = {};
    
    if (query?.name) {
      filter['name'] = { $regex: query.name, $options: 'i' };
    }
    
    if (query?.email) {
      filter['email'] = { $regex: query.email, $options: 'i' };
    }

    if (query?.age) {
      filter['age'] = query.age;
    }

    return await this.userModel.find(filter).exec();
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userModel.findById(id).exec();
    
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    
    return user;
  }

  // Static data for testing (before MongoDB connection)
  private staticUsers = [
    { id: '1', name: 'John Doe', email: 'john@example.com', age: '25' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', age: '30' },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', age: '28' },
  ];

  async findAllStatic(query?: any): Promise<any[]> {
    let users = [...this.staticUsers];
    
    if (query?.name) {
      users = users.filter(user => 
        user.name.toLowerCase().includes(query.name.toLowerCase())
      );
    }
    
    if (query?.email) {
      users = users.filter(user => 
        user.email.toLowerCase().includes(query.email.toLowerCase())
      );
    }

    if (query?.age) {
      users = users.filter(user => user.age === query.age);
    }

    return users;
  }

  async findOneStatic(id: string): Promise<any> {
    const user = this.staticUsers.find(user => user.id === id);
    
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    
    return user;
  }
}
