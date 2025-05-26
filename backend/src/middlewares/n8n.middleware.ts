import { NextFunction, Request, Response } from 'express';
import { HttpException } from '@exceptions/httpException';
import { logger } from '@utils/logger';

export const n8nMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const b64auth = (req.headers.authorization || '').split(' ')[1] || ''
        const [user, password] = Buffer.from(b64auth, 'base64').toString().split(':')

        next();
    } catch (error) {
        next(error);
    }
};
