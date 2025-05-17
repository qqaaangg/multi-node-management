import {NextFunction, Request, Response} from 'express';
import {HttpException} from '@exceptions/httpException';
import {logger} from '@utils/logger';

export const ErrorMiddleware = (error: HttpException, req: Request, res: Response, next: NextFunction) => {
    try {
        const status: number = error.status || 500;
        const message: string = error.message || 'Something went wrong';
        // logger.error(JSON.stringify(error))
        logger.error((req.params))
        logger.error((req.body))
        logger.error(`[${req.method}] ${req.path} >> StatusCode:: ${status}, Message:: ${message}`);
        res.status(status).json({message});
    } catch (error) {
        // logger.info(JSON.stringify(error));
        next(error);
    }
};
