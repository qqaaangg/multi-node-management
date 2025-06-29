import { Response } from 'express';
import { Container } from 'typedi';
import { RequestWithUser } from '@interfaces/auth.interface';
import { User } from '@interfaces/users.interface';
import { AuthService } from '@services/auth.service';
import { Controller, Req, Body, Post, Put, UseBefore, HttpCode, Res, Get } from 'routing-controllers';
import { CreateUserDto, AuthUserDto } from '@dtos/users.dto';
import { AuthMiddleware } from '@middlewares/auth.middleware';
import { ValidationMiddleware } from '@middlewares/validation.middleware';
import { getDecodedOAuthGoogle } from '@/utils/google';
import { logger } from '@/utils/logger';

@Controller()
export class AuthController {
  public auth = Container.get(AuthService);

  @Post('/signup')
  @UseBefore(ValidationMiddleware(CreateUserDto))
  @HttpCode(201)
  async signUp(@Body() userData: User) {
    const signUpUserData: User = await this.auth.signup(userData);
    return { data: signUpUserData, message: 'signup' };
  }

  @Post('/login/google')
  async googleLogin(@Res() res: Response, @Body() googleData) {
    const { payload } = await getDecodedOAuthGoogle(googleData.credential);
    const { cookie, findUser } = await this.auth.login3rdParty(payload.email);
    res.setHeader('Set-Cookie', [`${cookie}; Path=/; SameSite=None; Secure`]);
    return { data: findUser, message: 'Google login' };
  }

  @Post('/login')
  @UseBefore(ValidationMiddleware(AuthUserDto))
  async logIn(@Res() res: Response, @Body() userData: User) {
    const { cookie, findUser } = await this.auth.login(userData);

    res.setHeader('Set-Cookie', [`${cookie}; SameSite=None; Secure`]);
    return { data: findUser, message: 'login' };
  }

  @Post('/logout')
  @UseBefore(AuthMiddleware)
  async logOut(@Req() req: RequestWithUser, @Res() res: Response) {
    const userData: User = req.user;
    const logOutUserData: User = await this.auth.logout(userData);

    res.setHeader('Set-Cookie', [
      'Authorization=; Max-age=0',
      'userId=; Max-age=0',
      'fullName=; Max-age=0'
    ]);
    return { data: logOutUserData, message: 'logout' };
  }

  @Put('/changepassword')
  @UseBefore(AuthMiddleware)
  async changePassword(@Body() passworData, @Req() req: RequestWithUser, @Res() res: Response) {
    const userData: User = req.user;
    const changedUserData: User = await this.auth.changePassword(userData, passworData);

    res.setHeader('Set-Cookie', ['Authorization=; Max-age=0']);
    return { data: changedUserData, message: 'changed' };
  }
}
