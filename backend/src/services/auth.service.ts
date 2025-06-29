import { compare, hash } from 'bcrypt';
import { PrismaClient } from '@prisma/client';
import { sign } from 'jsonwebtoken';
import { Service } from 'typedi';
import { SECRET_KEY } from '@config';
import { CreateUserDto } from '@dtos/users.dto';
import { HttpException } from '@exceptions/httpException';
import { DataStoredInToken, TokenData } from '@interfaces/auth.interface';
import { User } from '@interfaces/users.interface';
import { logger } from '@/utils/logger';

@Service()
export class AuthService {
  public users = new PrismaClient().user;

  public async signup(userData: CreateUserDto): Promise<User> {
    const findUser: User = await this.users.findUnique({ where: { email: userData.email } });
    if (findUser) throw new HttpException(409, `This email ${userData.email} already exists`);

    const hashedPassword = await hash(userData.password, 10);
    const createUserData: Promise<User> = this.users.create({ data: { ...userData, password: hashedPassword } });

    return createUserData;
  }

  public async login(userData: CreateUserDto): Promise<{ cookie: string; findUser: User }> {
    const findUser: User = await this.users.findUnique({ where: { email: userData.email } });
    if (!findUser) throw new HttpException(404, `This email ${userData.email} was not found`);
    if (findUser.status === 0) throw new HttpException(403, `This account ${userData.email} hasn't been activated yet.`);

    const isPasswordMatching: boolean = await compare(userData.password, findUser.password);
    if (!isPasswordMatching) throw new HttpException(409, "Password is incorrect.");

    const tokenData = this.createToken(findUser);
    const cookie = this.createCookie(tokenData, findUser);

    return { cookie, findUser };
  }

  public async login3rdParty(email: string): Promise<{ cookie: string; findUser: User }> {
    const findUser: User = await this.users.findUnique({ where: { email: email } });
    if (!findUser) throw new HttpException(409, `This email ${email} was not found`);
    if (findUser.status === 0) throw new HttpException(403, `This account ${email} hasn't been activated yet.`);
    const tokenData = this.createToken(findUser);
    const cookie = this.createCookie(tokenData, findUser);

    return { cookie, findUser };
  }

  public async logout(userData: User): Promise<User> {
    const findUser: User = await this.users.findFirst({ where: { email: userData.email } });
    if (!findUser) throw new HttpException(409, "User doesn't exist");

    return findUser;
  }

  public createToken(user: User): TokenData {
    const dataStoredInToken: DataStoredInToken = { id: user.id };
    const secretKey: string = SECRET_KEY;
    const expiresIn: number = 60 * 60 * 24 * 365;

    return { expiresIn, token: sign(dataStoredInToken, secretKey, { expiresIn }) };
  }

  public createCookie(tokenData: TokenData, user: User): string {
    return `Authorization=${tokenData.token}; userId=${user.id}; fullName=${user.fullName}; HttpOnly; Max-Age=${tokenData.expiresIn};`;
  }

  public async changePassword(userData: User, passworData: { currentPassword: string, newPassword: string }): Promise<User> {
    const findUser: User = await this.users.findFirst({ where: { email: userData.email } });
    if (!findUser) throw new HttpException(409, "User doesn't exist");
    const isPasswordMatching: boolean = await compare(passworData.currentPassword, findUser.password);
    if (!isPasswordMatching) throw new HttpException(409, "Password is not matching");
    const hashedPassword = await hash(passworData.newPassword, 10);
    const updateUserData: User = await this.users.update({
      where: { email: userData.email },
      data: {
        password: hashedPassword
      }
    });
    return updateUserData;
  }
}
