import { PrismaClient } from '@prisma/client';
import { NextFunction, Response } from 'express';
import { verify } from 'jsonwebtoken';
import { SECRET_KEY } from '@config';
import { HttpException } from '@exceptions/httpException';
import { DataStoredInToken, RequestWithUser } from '@interfaces/auth.interface';
import { logger } from '@/utils/logger';

export enum AccountType {
  MEMBER = 1,
  MANAGER = 2,
  LEADER = 5,
  ADMIN = 10,
}

const getAuthorization = (req) => {
  const cookie = req.cookies['Authorization'];
  if (cookie) return cookie;

  const header = req.header('Authorization');
  if (header) return header.split('Bearer ')[1];

  return null;
}

export const AuthMiddleware = async (req: RequestWithUser, res: Response, next: NextFunction) => {
  try {
    const Authorization = getAuthorization(req);
    
    if (Authorization) {
      const { id } = (await verify(Authorization, SECRET_KEY)) as DataStoredInToken;
      const users = new PrismaClient().user;
      const findUser = await users.findUnique({ where: { id: Number(id) } });

      if (findUser) {
        req.user = findUser;
        next();
      } else {
        next(new HttpException(401, 'Wrong authentication token'));
      }
    } else {
      next(new HttpException(401, 'Authentication token missing'));
    }
  } catch (error) {
    next(new HttpException(401, 'Wrong authentication token'));
  }
};

export const PermissionMiddleware = (rule: AccountType = AccountType.MEMBER) => {
  return async (req: RequestWithUser, res: Response, next: NextFunction) => {
    try {
      const Authorization = getAuthorization(req);
      
      if (Authorization) {
        const { id } = (await verify(Authorization, SECRET_KEY)) as DataStoredInToken;
        const users = new PrismaClient().user;
        const findUser = await users.findUnique({ where: { id: Number(id) } });

        if (findUser && findUser.roleId >= rule) {
          req.user = findUser;
          next();
        } else {
          next(new HttpException(403, 'Permission denied'));
        }
      } else {
        next(new HttpException(403, 'Permission denied'));
      }
    } catch (error) {
      logger.error(`PermissionMiddleware error: ${error}`);
      next(new HttpException(403, 'Permission denied'));
    }
  };
}