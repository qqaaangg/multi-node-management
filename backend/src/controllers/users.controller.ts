import { Controller, Param, Body, Get, Post, Put, Delete, HttpCode, UseBefore, Req } from 'routing-controllers';
import { Container } from 'typedi';
import { User } from '@interfaces/users.interface';
import { RequestWithUser } from '@interfaces/auth.interface';
import { UserService } from '@services/users.service';
import { OpenAPI } from 'routing-controllers-openapi';
import { CreateUserDto } from '@dtos/users.dto';
import { AuthMiddleware } from '@middlewares/auth.middleware';
import { ValidationMiddleware } from '@middlewares/validation.middleware';
import { logger } from '@/utils/logger';

@Controller()
export class UserController {
  public user = Container.get(UserService);

  @Get('/users')
  @OpenAPI({ summary: 'Return a list of users' })
  async getUsers() {
    const findAllUsersData: User[] = await this.user.findAllUser();
    return { data: findAllUsersData, message: 'findAll' };
  }

  @Get('/user')
  @UseBefore(AuthMiddleware)
  async getCurrentUser(@Req() req: RequestWithUser) {
    const rawData: User = req.user;
    const userData: User = await this.user.findUser(rawData);
    return { data: userData, message: 'authenticated' };;
  }

  @Get('/user/:id')
  @OpenAPI({ summary: 'Return find a user' })
  async getUserById(@Param('id') userId: number) {
    const findOneUserData: User = await this.user.findUserById(userId);
    return { data: findOneUserData, message: 'findOne' };
  }

  @Post('/user')
  @HttpCode(201)
  @UseBefore(ValidationMiddleware(CreateUserDto))
  @OpenAPI({ summary: 'Create a new user' })
  async createUser(@Body() userData: User) {
    logger.info('Get User info');
    const createUserData: User = await this.user.createUser(userData);
    return { data: createUserData, message: 'created' };
  }

  @Put('/users/:id')
  @UseBefore(ValidationMiddleware(CreateUserDto, true))
  @OpenAPI({ summary: 'Update a user' })
  async updateUser(@Param('id') userId: number, @Body() userData: User) {
    const updateUserData: User = await this.user.updateUser(userId, userData);
    return { data: updateUserData, message: 'updated' };
  }

  @Delete('/users/:id')
  @OpenAPI({ summary: 'Delete a user' })
  async deleteUser(@Param('id') userId: number) {
    const deleteUserData: User = await this.user.deleteUser(userId);
    return { data: deleteUserData, message: 'deleted' };
  }
}
